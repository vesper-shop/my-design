import { readFile, writeFile, mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { sharingPages } from "../src/lib/metadata.ts";
import { escapeHtml, siteUrl } from "./site-metadata.ts";

const root = new URL("../", import.meta.url);
const dataUrl = async (type: string, path: string) =>
  `data:${type};base64,${await readFile(new URL(path, root), "base64")}`;
const sans = await dataUrl(
  "font/woff2",
  "../../packages/ui/src/fonts/hanken-grotesk-latin-wght-normal.woff2",
);
const serif = await dataUrl(
  "font/woff2",
  "../../packages/ui/src/fonts/source-serif-4-latin-wght-normal.woff2",
);
const palette = await readFile(new URL("../../packages/ui/src/styles/palette.css", root), "utf8");
const tokens = (
  await readFile(new URL("../../packages/ui/src/styles/tokens.css", root), "utf8")
).replace('@import "./palette.css";', "");
// icon-512.png is the source of the smaller icons and of the avatar on the sharing cards.
const avatarUrl = await dataUrl("image/png", "public/icon-512.png");
const vesperUrl = await dataUrl("image/png", "art/qiye-portrait.png");
const avatar = `<img src="${avatarUrl}" alt="">`;
await mkdir(new URL("public/og/", root), { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(`<!doctype html><html><head><style>
    body { margin:0; }
    img { display:block; width:100vw; height:100vh; }
    </style></head><body>${avatar}</body></html>`);
  for (const icon of [
    { size: 180, name: "apple-touch-icon.png" },
    { size: 192, name: "icon-192.png" },
  ]) {
    await page.setViewportSize({ width: icon.size, height: icon.size });
    await page.screenshot({ path: new URL(`public/${icon.name}`, root).pathname });
  }
  const webp = await page.evaluate(() => {
    const image = document.querySelector("img");
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 96;
    const context = canvas.getContext("2d");
    if (!image || !context) throw new Error("Missing avatar");
    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, 96, 96);
    return canvas.toDataURL("image/webp", 0.9).replace("data:image/webp;base64,", "");
  });
  await writeFile(new URL("public/avatar.webp", root), webp, "base64");
  const iconSizes = [16, 32, 48];
  const iconHeader = Buffer.alloc(6 + 16 * iconSizes.length);
  iconHeader.writeUInt16LE(1, 2);
  iconHeader.writeUInt16LE(iconSizes.length, 4);
  const iconImages: Buffer[] = [];
  let iconOffset = iconHeader.length;
  for (const [index, size] of iconSizes.entries()) {
    await page.setViewportSize({ width: size, height: size });
    const png = await page.screenshot({ type: "png" });
    const entry = 6 + index * 16;
    iconHeader[entry] = size;
    iconHeader[entry + 1] = size;
    iconHeader.writeUInt16LE(1, entry + 4);
    iconHeader.writeUInt16LE(32, entry + 6);
    iconHeader.writeUInt32LE(png.length, entry + 8);
    iconHeader.writeUInt32LE(iconOffset, entry + 12);
    iconImages.push(png);
    iconOffset += png.length;
  }
  await writeFile(new URL("public/favicon.ico", root), Buffer.concat([iconHeader, ...iconImages]));
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(`<!doctype html><html lang="en"><head><style>
  ${palette}${tokens}
  @font-face { font-family:"Hanken Grotesk Variable"; src:url("${sans}"); font-weight:100 900; }
  @font-face { font-family:"Source Serif 4 Variable"; src:url("${serif}"); font-weight:200 900; }
  html,body { width:1200px; height:630px; margin:0; }
  body { box-sizing:border-box; display:flex; flex-direction:column; justify-content:center; gap:20px;
    padding:0 96px; background:var(--color-background); color:var(--color-foreground);
    font-family:var(--font-sans); }
  img { width:128px; height:128px; border-radius:50%; }
  strong { margin-top:12px; font:var(--weight-display) 72px/1.1 var(--font-heading); letter-spacing:-0.02em; }
  h1 { margin:0; max-width:1000px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
    font-size:36px; font-weight:400; }
  p { margin:0; font-size:22px; color:var(--color-muted-foreground); }
  </style></head><body>${avatar}<strong>My Design</strong><h1></h1>
  <p>${escapeHtml(new URL(siteUrl).hostname)}</p></body></html>`);
  const images = new Map(sharingPages.map((item) => [item.imagePath, item]));
  for (const item of images.values()) {
    await page.evaluate(
      async ({ locale, imageHeading, picture }) => {
        document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
        const heading = document.querySelector("h1");
        const image = document.querySelector("img");
        if (!heading || !image) throw new Error("Missing Open Graph template element");
        heading.textContent = imageHeading;
        image.src = picture;
        await image.decode();
      },
      { ...item, picture: item.route === "stickers" ? vesperUrl : avatarUrl },
    );
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: new URL(`public${item.imagePath}`, root).pathname, type: "png" });
  }
} finally {
  await browser.close();
}
await writeFile(
  new URL("public/robots.txt", root),
  `User-agent: *\nAllow: /\nContent-Signal: search=yes, ai-input=yes\n\nSitemap: ${siteUrl}sitemap.xml\n`,
);
await writeFile(
  new URL("public/sitemap.xml", root),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sharingPages.map((page) => `<url><loc>${escapeHtml(new URL(page.path, siteUrl).href)}</loc></url>`).join("")}</urlset>\n`,
);
