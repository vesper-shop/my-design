import { readFile, writeFile, mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import { sharingPages } from "../src/lib/metadata.ts";
import { escapeHtml, siteUrl } from "./site-metadata.ts";
import content from "../src/content/showcase.json" with { type: "json" };

const root = new URL("../", import.meta.url);
const font = async (path: string) =>
  `data:font/woff2;base64,${(await readFile(new URL(`node_modules/${path}`, root))).toString("base64")}`;
const geist = await font("@fontsource-variable/geist/files/geist-latin-wght-normal.woff2");
const palette = await readFile(new URL("src/styles/palette.css", root), "utf8");
const tokens = (await readFile(new URL("src/styles/tokens.css", root), "utf8")).replace(
  '@import "./palette.css";',
  "",
);
const avatar = (await readFile(new URL(`public${content.oc.portrait.src}`, root))).toString(
  "base64",
);
const base = (await readFile(new URL("scripts/og-base.jpg", root))).toString("base64");
await mkdir(new URL("public/og/", root), { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(`<!doctype html><html><head><style>
    html,body { margin:0; width:100%; height:100%; }
    img { display:block; width:100%; height:100%; object-fit:contain; }
    </style></head><body><img src="data:image/png;base64,${avatar}" alt=""></body></html>`);
  await page.evaluate(() => Promise.all(Array.from(document.images, (img) => img.decode())));
  for (const icon of [
    { size: 180, name: "apple-touch-icon.png" },
    { size: 192, name: "icon-192.png" },
    { size: 512, name: "icon-512.png" },
  ]) {
    await page.setViewportSize({ width: icon.size, height: icon.size });
    await page.screenshot({ path: new URL(`public/${icon.name}`, root).pathname });
  }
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
  // The base image carries the fixed part of every card: the warm wash, the illustration card
  // and the handwritten name. Each page only adds its own heading, cut to a single line.
  await page.setContent(`<!doctype html><html lang="en"><head>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC&display=block">
  <style>
  ${palette}${tokens}
  @font-face { font-family: Geist; src: url("${geist}"); font-weight:100 900; }
  html,body { width:1200px; height:630px; margin:0; }
  body { position:relative; background:url("data:image/jpeg;base64,${base}") center / cover; }
  h1, p { position:absolute; left:76px; margin:0; white-space:nowrap; }
  h1 { top:356px; max-width:500px; overflow:hidden; text-overflow:ellipsis;
    font:400 31px "LXGW WenKai TC",sans-serif; color:var(--color-foreground); }
  p { top:420px; font:400 21px Geist,sans-serif; color:var(--color-muted-foreground); }
  </style></head><body><h1></h1><p>${escapeHtml(new URL(siteUrl).hostname)}</p></body></html>`);
  for (const item of sharingPages) {
    await page.evaluate((item) => {
      document.documentElement.lang = item.locale === "zh" ? "zh-CN" : "en";
      const heading = document.querySelector("h1");
      if (!heading) throw new Error("Missing Open Graph template element");
      heading.textContent = item.heading.replaceAll("\n", " ");
    }, item);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: new URL(`public${item.imagePath}`, root).pathname, type: "png" });
  }
} finally {
  await browser.close();
}
await writeFile(
  new URL("public/robots.txt", root),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
);
await writeFile(
  new URL("public/sitemap.xml", root),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sharingPages.map((page) => `<url><loc>${escapeHtml(new URL(page.path, siteUrl).href)}</loc></url>`).join("")}</urlset>\n`,
);
