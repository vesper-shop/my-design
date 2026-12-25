import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Cat } from "lucide-react";
import { chromium } from "@playwright/test";
import { sharingPages } from "../src/lib/metadata.ts";
import { escapeHtml, siteUrl } from "./site-metadata.ts";

const root = new URL("../", import.meta.url);
const font = async (path: string) =>
  `data:font/woff2;base64,${(await readFile(new URL(`node_modules/${path}`, root))).toString("base64")}`;
const geist = await font("@fontsource-variable/geist/files/geist-latin-wght-normal.woff2");
const palette = await readFile(new URL("src/styles/palette.css", root), "utf8");
const tokens = (await readFile(new URL("src/styles/tokens.css", root), "utf8")).replace(
  '@import "./palette.css";',
  "",
);
// The feline mark from the sidebar is the site's icon and the mark on every sharing card.
const mark = renderToStaticMarkup(createElement(Cat, { strokeWidth: 1.75, "aria-hidden": true }));
await mkdir(new URL("public/og/", root), { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(`<!doctype html><html><head><style>
    ${palette}
    html,body { margin:0; width:100%; height:100%; }
    body { display:grid; place-items:center; background:var(--palette-dark-0); color:var(--palette-gold-dark); }
    svg { width:64%; height:64%; }
    </style></head><body>${mark}</body></html>`);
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
  await page.setContent(`<!doctype html><html lang="en"><head><style>
  ${palette}${tokens}
  @font-face { font-family: Geist; src: url("${geist}"); font-weight:100 900; }
  html,body { width:1200px; height:630px; margin:0; }
  body { box-sizing:border-box; display:flex; flex-direction:column; justify-content:center; gap:20px;
    padding:0 96px; background:var(--color-background); color:var(--color-foreground);
    font-family:Geist,"PingFang SC","Noto Sans SC",sans-serif; }
  svg { width:72px; height:72px; color:var(--color-secondary); }
  strong { font-size:72px; font-weight:650; letter-spacing:-0.02em; }
  h1 { margin:0; max-width:1000px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
    font-size:36px; font-weight:450; }
  p { margin:0; font-size:22px; color:var(--color-muted-foreground); }
  </style></head><body>${mark}<strong>My Design</strong><h1></h1>
  <p>${escapeHtml(new URL(siteUrl).hostname)}</p></body></html>`);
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
  `User-agent: *\nAllow: /\nContent-Signal: search=yes, ai-input=yes\n\nSitemap: ${siteUrl}sitemap.xml\n`,
);
await writeFile(
  new URL("public/sitemap.xml", root),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sharingPages.map((page) => `<url><loc>${escapeHtml(new URL(page.path, siteUrl).href)}</loc></url>`).join("")}</urlset>\n`,
);
