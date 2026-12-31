import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import sharp from "sharp";
import stickers from "../src/content/sticker-sheet.json" with { type: "json" };
import { portraitWidths } from "../src/lib/stickers.ts";

const root = new URL("../", import.meta.url);
const art = new URL("art/", root);
const telegram = process.argv.includes("--telegram");
const script = (await stat(new URL(import.meta.url))).mtimeMs;

async function stale(output: URL, ...sources: URL[]) {
  const target = await stat(output).catch(() => null);
  if (!target) return true;
  const newest = Math.max(
    script,
    ...(await Promise.all(sources.map(async (s) => (await stat(s)).mtimeMs))),
  );
  return target.mtimeMs < newest;
}

/** Removes the flat sheet background from one crop and keeps the sticker itself. */
function cutOut(data: Buffer, width: number, height: number) {
  const at = (x: number, y: number) => (y * width + x) * 4;
  const border: number[] = [];
  for (let x = 0; x < width; x++) border.push(at(x, 0), at(x, height - 1));
  for (let y = 0; y < height; y++) border.push(at(0, y), at(width - 1, y));
  const counts = Array<number>(256).fill(0);
  for (const i of border) {
    const grey = Math.round(
      (data.readUInt8(i) + data.readUInt8(i + 1) + data.readUInt8(i + 2)) / 3,
    );
    counts[grey]++;
  }
  const background = counts.indexOf(Math.max(...counts));
  const near = (i: number) =>
    Math.max(
      Math.abs(data.readUInt8(i) - background),
      Math.abs(data.readUInt8(i + 1) - background),
      Math.abs(data.readUInt8(i + 2) - background),
    ) <= 12;

  const clear = new Uint8Array(width * height);
  const queue: number[] = [];
  for (const i of border) {
    const p = i / 4;
    if (!clear[p] && near(i)) {
      clear[p] = 1;
      queue.push(p);
    }
  }
  for (const p of queue) {
    const x = p % width;
    const y = (p - x) / width;
    for (const [nx, ny] of [
      [x - 1, y],
      [x + 1, y],
      [x, y - 1],
      [x, y + 1],
    ] satisfies [number, number][]) {
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const n = ny * width + nx;
      if (!clear[n] && near(n * 4)) {
        clear[n] = 1;
        queue.push(n);
      }
    }
  }

  // Grid crops can include slivers of neighbouring stickers: keep the main shape and
  // its detached marks, but drop small pieces that touch the crop edge.
  const label = new Int32Array(width * height).fill(-1);
  const pieces: { size: number; edge: boolean }[] = [];
  for (let start = 0; start < width * height; start++) {
    if (clear[start] || label[start] !== -1) continue;
    const piece = { size: 0, edge: false };
    const id = pieces.push(piece) - 1;
    label[start] = id;
    const stack = [start];
    for (const p of stack) {
      piece.size++;
      const x = p % width;
      const y = (p - x) / width;
      if (x === 0 || y === 0 || x === width - 1 || y === height - 1) piece.edge = true;
      for (const n of [p - 1, p + 1, p - width, p + width]) {
        if (n < 0 || n >= width * height) continue;
        if ((n === p - 1 && x === 0) || (n === p + 1 && x === width - 1)) continue;
        if (!clear[n] && label[n] === -1) {
          label[n] = id;
          stack.push(n);
        }
      }
    }
  }
  const largest = Math.max(...pieces.map((piece) => piece.size));
  const keep = pieces.map(
    (piece) => piece.size >= largest * 0.005 && !(piece.edge && piece.size < largest * 0.15),
  );
  for (const [p, id] of label.entries()) {
    if (clear[p] || !keep[id]) data[p * 4 + 3] = 0;
  }
}

interface Sticker {
  crop: { x: number; y: number; width: number; height: number };
}

async function sticker(item: Sticker, size: number, margin: number) {
  const { data, info } = await sharp(new URL(stickers.sheet.src, art).pathname)
    .extract({
      left: item.crop.x,
      top: item.crop.y,
      width: item.crop.width,
      height: item.crop.height,
    })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  cutOut(data, info.width, info.height);
  const trimmed = await sharp(data, { raw: info }).trim({ threshold: 0 }).png().toBuffer();
  // sharp keeps only the last resize of a pipeline, so fit first and pad to a square after.
  const { data: fitted, info: fit } = await sharp(trimmed)
    .resize(size - margin * 2, size - margin * 2, { fit: "inside", kernel: "lanczos3" })
    .png()
    .toBuffer({ resolveWithObject: true });
  const left = Math.floor((size - fit.width) / 2);
  const top = Math.floor((size - fit.height) / 2);
  return sharp(fitted).extend({
    top,
    bottom: size - fit.height - top,
    left,
    right: size - fit.width - left,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  });
}

const sheet = new URL(stickers.sheet.src, art);

if (telegram) {
  const out = new URL(`telegram/v${stickers.version}/`, root);
  await mkdir(out, { recursive: true });
  for (const [index, item] of stickers.items.entries()) {
    const file = new URL(`${String(index + 1).padStart(2, "0")}-${item.id}.png`, out);
    const image = await sticker(item, 512, 16);
    let data = await image.clone().png({ compressionLevel: 9 }).toBuffer();
    // Telegram caps static stickers at 512 KB; a 256-colour palette keeps busy ones under it.
    if (data.length > 512 * 1024) data = await image.png({ palette: true, quality: 95 }).toBuffer();
    if (data.length > 512 * 1024)
      throw new Error(`${file.pathname} is over Telegram's 512 KB limit`);
    await writeFile(file, data);
  }
  await writeFile(
    new URL("emoji.txt", out),
    stickers.items.map((item, index) => `${index + 1}\t${item.id}\t${item.emoji}`).join("\n") +
      "\n",
  );
  console.log(`Telegram stickers written to ${out.pathname}`);
} else {
  const output = new URL("public/art/", root);
  const cutouts = new URL(`public/stickers/v${stickers.version}/`, root);
  await mkdir(output, { recursive: true });
  await mkdir(cutouts, { recursive: true });
  for (const name of (await readdir(art)).filter((file) => file.endsWith(".png"))) {
    const source = new URL(name, art);
    const target = new URL(name.replace(/\.png$/, ".webp"), output);
    if (await stale(target, source))
      await sharp(source.pathname).webp({ quality: 86 }).toFile(target.pathname);
  }
  const portrait = new URL("qiye-portrait.png", art);
  for (const width of portraitWidths) {
    const target = new URL(`qiye-portrait-${width}.webp`, output);
    if (await stale(target, portrait))
      await sharp(portrait.pathname).resize(width).webp({ quality: 86 }).toFile(target.pathname);
  }
  for (const item of stickers.items) {
    const target = new URL(`${item.id}.webp`, cutouts);
    if (await stale(target, sheet))
      await (
        await sticker(item, 320, 8)
      )
        .webp({ quality: 90, alphaQuality: 100 })
        .toFile(target.pathname);
  }
}
