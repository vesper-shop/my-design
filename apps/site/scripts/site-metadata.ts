import content from "../src/content/showcase.json" with { type: "json" };
import chinese from "../src/content/showcase.zh.json" with { type: "json" };
import englishDocuments from "../src/content/documents.json" with { type: "json" };
import chineseDocuments from "../src/content/documents.zh.json" with { type: "json" };
import componentText from "../src/content/components.json" with { type: "json" };
import chineseComponentText from "../src/content/components.zh.json" with { type: "json" };
import stickers from "../src/content/stickers.json" with { type: "json" };
import chineseStickers from "../src/content/stickers.zh.json" with { type: "json" };
import { docs } from "@my-design/ui/docs";
import {
  areaOf,
  areaPath,
  areas,
  findComponent,
  pageMetadata,
  pagePath,
} from "../src/lib/metadata.ts";
import type { Locale, PageMetadata } from "../src/lib/metadata.ts";
import { themeKey } from "../src/lib/storage.ts";
import { readFileSync } from "node:fs";

export const siteUrl = "https://design.kawa.ee/";

export const escapeHtml = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const palette = readFileSync(
  new URL(import.meta.resolve("@my-design/ui/styles/palette.css")),
  "utf8",
);
const tokens = readFileSync(
  new URL(import.meta.resolve("@my-design/ui/styles/tokens.css")),
  "utf8",
);
const paletteValues = new Map(
  [...palette.matchAll(/(--palette-[\w-]+):\s*(#[\da-f]{6})/gi)].map(([, name, value]) => [
    name,
    value,
  ]),
);
const darkStart = tokens.indexOf(".dark {");
const colorValues = (css: string) =>
  new Map(
    [...css.matchAll(/(--color-[\w-]+):\s*var\((--palette-[\w-]+)\)/g)].map(([, token, name]) => [
      token,
      paletteValues.get(name),
    ]),
  );
const lightValues = colorValues(tokens.slice(0, darkStart));
const darkValues = new Map([...lightValues, ...colorValues(tokens.slice(darkStart))]);
function colorValue(theme: "light" | "dark", token: string) {
  const value = (theme === "dark" ? darkValues : lightValues).get(token);
  if (!value) throw new Error(`Missing ${theme} value for ${token}`);
  return value;
}

function pageSections(locale: Locale, route: string) {
  const { navigation, sections } = locale === "zh" ? chinese : content;
  if (route.includes("/")) return [];
  return sections.filter(({ group }) =>
    navigation.groups.some(({ id, area }) => id === group && area === areaOf(route)),
  );
}

/** What a chapter of the stickers page says, for readers without the pictures. */
function stickerBlocks(locale: Locale) {
  const { keywords, items, character, wardrobe, gallery } =
    locale === "zh" ? chineseStickers : stickers;
  const list = (entries: string[]) => entries.map((entry) => `- ${entry}`).join("\n");
  const chapters: Record<string, string[]> = {
    stickers: [list(items.map(({ title }) => title))],
    character: [
      list(character.facts.map(({ label, value }) => `${label}: ${value}`)),
      list(character.appearance.map(({ label, text }) => `${label}: ${text}`)),
      list(character.habits),
      ...character.personality.map(({ title, text }) => `### ${title}\n\n${text}`),
    ],
    wardrobe: [list(wardrobe.outfits.map(({ title, description }) => `${title}: ${description}`))],
    gallery: [
      list(gallery.flatMap(({ pictures }) => pictures).map(({ title, alt }) => `${title}: ${alt}`)),
    ],
  };
  return [
    keywords.join(locale === "zh" ? "、" : ", "),
    ...pageSections(locale, "stickers").flatMap(({ id, title, description }) => [
      `## ${title}\n\n${description}`,
      ...chapters[id],
    ]),
  ];
}

function siteLinks(locale: Locale) {
  const { navigation } = locale === "zh" ? chinese : content;
  return `<ul>${areas
    .map(
      (area) =>
        `<li><a href="${areaPath(locale, area)}">${escapeHtml(navigation.areas[area])}</a></li>`,
    )
    .join("")}</ul>`;
}

function readableText(locale: Locale, page: PageMetadata) {
  const { principles, colors, typography } = locale === "zh" ? chinese : content;
  const blocks = [
    `<h1>${escapeHtml(page.heading)}</h1>`,
    `<p>${escapeHtml(page.subtitle)}</p>`,
    ...(page.route === "" ? [siteLinks(locale)] : []),
    ...(page.route !== "guide"
      ? pageSections(locale, page.route).map(
          ({ title, description }) =>
            `<h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>`,
        )
      : [
          ...[
            ...pageSections(locale, page.route),
            ...principles.map(({ title, text }) => ({ title, description: text })),
          ].map(
            ({ title, description }) =>
              `<h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>`,
          ),
          `<ul>${[...colors, ...typography]
            .map(({ token, role }) => `<li>${escapeHtml(`${token}: ${role}`)}</li>`)
            .join("")}</ul>`,
        ]),
  ];
  return `<noscript><main>${blocks.join("")}</main></noscript>`;
}

function areaBlocks(locale: Locale, route: string) {
  if (route === "stickers") return stickerBlocks(locale);
  if (route === "themes")
    return pageSections(locale, route).map(
      ({ id, title, description }) => `## ${title}\n\n\`data-theme="${id}"\` ${description}`,
    );
  const { labels, groups } = locale === "zh" ? chineseComponentText : componentText;
  if (route === "components")
    return Object.entries(groups).flatMap(([group, title]) => [
      `## ${title}`,
      docs
        .filter((item) => item.group === group)
        .map(
          ({ id, name, description }) =>
            `- [${name}](${new URL(pagePath(locale, `components/${id}`), siteUrl).href}): ${description[locale]}`,
        )
        .join("\n"),
    ]);
  const component = findComponent(route);
  if (!component) return [];
  return [
    `## ${labels.usage}\n\n\`\`\`tsx\n${component.usage}\n\`\`\``,
    `## ${labels.props}\n\n${
      component.props.length
        ? component.props
            .map(
              (prop) =>
                `- \`${prop.name}\`: \`${prop.type}\`${"default" in prop ? ` = \`${prop.default}\`` : ""}. ${prop.text[locale]}`,
            )
            .join("\n")
        : labels.noProps
    }`,
  ];
}

/** The home page has no text of its own, so its Markdown is the guide. */
export function renderMarkdown(locale: Locale, route = "") {
  const page = pageMetadata(locale, route);
  const copy = locale === "zh" ? chinese : content;
  const { principles, colors, typography, typeRules, patterns, layers, structure, usage } = copy;
  const { documents } = locale === "zh" ? chineseDocuments : englishDocuments;
  const blocks = documents
    .filter(({ id }) => route === `documents/${id}`)
    .flatMap(({ metrics, blocks }) => [
      ...metrics.map(({ value, label }) => `${label}: ${value}`),
      ...blocks.map(({ kind, text, items }) => {
        if (kind === "heading") return `## ${text}`;
        if (kind === "quote") return `> ${text}`;
        if (kind === "code") return `\`\`\`\n${text}\n\`\`\``;
        if (kind === "list") return items.map((item) => `- ${item}`).join("\n");
        return text;
      }),
    ]);
  const rules = [
    ...principles.map(({ title, text }) => ({ section: "principles", title, text })),
    ...[...layers.kinds, ...layers.rules, ...layers.tokens].map(({ title, text }) => ({
      section: "layers",
      title,
      text,
    })),
    ...typeRules.map(({ title, text }) => ({ section: "typography", title, text })),
    ...Object.values(patterns).map(({ title, text, avoid }) => ({
      section: "patterns",
      title,
      text: `${text}\n\n${avoid}`,
    })),
  ];
  const list = (entries: { token: string; label: string }[]) =>
    entries.map(({ token, label }) => `- \`${token}\`: ${label}`).join("\n");
  /** What the page shows with samples instead of words. */
  const samples: Record<string, string[]> = {
    typography: [
      `### ${copy.typeScale.title}`,
      copy.typeScale.rows
        .map(({ label, size, line, weight }) => `- ${label}: \`${size}\` \`${line}\` \`${weight}\``)
        .join("\n"),
    ],
    structure: [
      `### ${structure.spacingTitle}`,
      [structure.compact, structure.comfortable, structure.generous]
        .map((text) => `- ${text}`)
        .join("\n"),
      `### ${structure.radiusTitle}`,
      list(copy.radii),
      structure.nested,
    ],
    layers: [
      list(
        layers.kinds.map(({ title, fill, shadow }) => ({ token: shadow || fill, label: title })),
      ),
    ],
    motion: [list(copy.motion), copy.motionNote],
    usage: [
      ...usage.steps.map(({ title, code }) => `### ${title}\n\n\`\`\`\n${code}\n\`\`\``),
      usage.notes.map((note) => `- ${note}`).join("\n"),
    ],
  };
  const guide = [
    ...pageSections(locale, "guide").flatMap(({ id, title, description }) => [
      `## ${title}\n\n${description}`,
      ...(samples[id] ?? []),
      ...rules
        .filter((rule) => rule.section === id)
        .map((rule) => `### ${rule.title}\n\n${rule.text}`),
    ]),
    "## Tokens",
    [
      ...colors.map(
        ({ token, role }) =>
          `- \`${token}\` \`${colorValue("light", token)}\`, dark \`${colorValue("dark", token)}\`: ${role}`,
      ),
      ...typography.map(({ token, name, role }) => `- \`${token}\`: ${name}, ${role}`),
    ].join("\n"),
    `### tokens.css\n\n\`\`\`css\n${tokens.trim()}\n\`\`\``,
  ];
  return `${[
    `# ${page.heading.replaceAll("\n", " ")}`,
    `> ${page.subtitle}`,
    ...(route === "" || route === "guide" ? guide : [...areaBlocks(locale, route), ...blocks]),
  ].join("\n\n")}\n`;
}

export function renderMetadata(html: string, locale: Locale, route = "") {
  const page = pageMetadata(locale, route);
  const url = new URL(page.path, siteUrl).href;
  const image = new URL(page.imagePath, siteUrl).href;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": route ? "CreativeWork" : "WebSite",
    name: page.title,
    description: page.description,
    url,
    image,
    inLanguage: locale === "zh" ? "zh-CN" : "en",
    author: {
      "@type": "Person",
      "@id": "https://kawa.ee/#person",
      name: "Pleasure1234",
      url: "https://kawa.ee/",
    },
  };
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    ...(["en", "zh"] satisfies Locale[]).map(
      (language) =>
        `<link rel="alternate" hreflang="${language === "zh" ? "zh-CN" : "en"}" href="${new URL(pagePath(language, route), siteUrl).href}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${new URL(pagePath("en", route), siteUrl).href}" />`,
    `<link rel="alternate" type="text/markdown" href="${escapeHtml(url)}index.md" />`,
    ...Object.entries({
      description: page.description,
      "application-name": page.siteName,
      "twitter:card": "summary_large_image",
      "twitter:title": page.title,
      "twitter:description": page.description,
      "twitter:image": image,
      "twitter:image:alt": page.imageAlt,
    }).map(([name, value]) => `<meta name="${name}" content="${escapeHtml(value)}" />`),
    ...Object.entries({
      "og:type": "website",
      "og:site_name": page.siteName,
      "og:title": page.title,
      "og:description": page.description,
      "og:url": url,
      "og:locale": page.ogLocale,
      "og:locale:alternate": locale === "en" ? "zh_CN" : "en_US",
      "og:image": image,
      "og:image:type": "image/png",
      "og:image:width": "1200",
      "og:image:height": "630",
      "og:image:alt": page.imageAlt,
    }).map(([property, value]) => `<meta property="${property}" content="${escapeHtml(value)}" />`),
    `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>`,
  ];
  return html
    .replace(/<html lang="[^"]*"/, `<html lang="${locale === "zh" ? "zh-CN" : "en"}"`)
    .replace(
      /<!-- site-metadata:start -->[\s\S]*?<!-- site-metadata:end -->/,
      `<!-- site-metadata:start -->\n${tags.join("\n")}\n<!-- site-metadata:end -->`,
    )
    .replace(
      /(?:<noscript>[\s\S]*?<\/noscript>)?<div id="root">/,
      () => `${readableText(locale, page)}<div id="root">`,
    )
    .replaceAll("%THEME_LIGHT%", colorValue("light", "--color-background"))
    .replaceAll("%THEME_DARK%", colorValue("dark", "--color-background"))
    .replace("__THEME_KEY__", themeKey);
}
