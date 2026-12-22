import content from "../src/content/showcase.json" with { type: "json" };
import chinese from "../src/content/showcase.zh.json" with { type: "json" };
import englishDocuments from "../src/content/documents.json" with { type: "json" };
import chineseDocuments from "../src/content/documents.zh.json" with { type: "json" };
import { pageMetadata, pagePath } from "../src/lib/metadata.ts";
import type { Locale } from "../src/lib/metadata.ts";
import { readFileSync } from "node:fs";

export const siteUrl = "https://design.kawa.ee/";

export const escapeHtml = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const palette = readFileSync(new URL("../src/styles/palette.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
function themeColor(theme: "light" | "dark" = "light") {
  const block = tokens.match(
    theme === "dark" ? /\.dark\s*\{([^}]+)\}/ : /:root\s*\{([^}]+)\}/,
  )?.[1];
  const name = block?.match(/--color-background:\s*var\((--palette-[\w-]+)\)/)?.[1];
  const values = new Map(
    [...palette.matchAll(/(--palette-[\w-]+):\s*(#[\da-f]{6})/gi)].map(([, name, value]) => [
      name,
      value,
    ]),
  );
  const value = name && values.get(name);
  if (!value) throw new Error(`Missing ${theme} background color`);
  return value;
}

function readableText(locale: Locale, page: ReturnType<typeof pageMetadata>) {
  const { sections, principles, colors, typography } = locale === "zh" ? chinese : content;
  const blocks = [
    `<h1>${escapeHtml(page.heading)}</h1>`,
    `<p>${escapeHtml(page.subtitle)}</p>`,
    ...(page.documentId
      ? []
      : [
          ...[
            ...sections,
            ...principles.map(({ title, text }) => ({ title, description: text })),
          ].map(
            ({ title, description }) =>
              `<h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>`,
          ),
          `<ul>${[...colors, ...typography]
            .map(({ token, name, role }) => `<li>${escapeHtml(`${token}: ${name}, ${role}`)}</li>`)
            .join("")}</ul>`,
        ]),
  ];
  return `<noscript><main>${blocks.join("")}</main></noscript>`;
}

export function renderMarkdown(locale: Locale, documentId?: string) {
  const page = pageMetadata(locale, documentId);
  const { sections, principles, colors, typography } = locale === "zh" ? chinese : content;
  const { documents } = locale === "zh" ? chineseDocuments : englishDocuments;
  const blocks = documents
    .filter(({ id }) => id === documentId)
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
  const guide = [
    ...sections.map(({ title, description }) => `## ${title}\n\n${description}`),
    ...principles.map(({ title, text }) => `## ${title}\n\n${text}`),
    [...colors, ...typography]
      .map(({ token, name, role }) => `- \`${token}\`: ${name}, ${role}`)
      .join("\n"),
  ];
  return `${[
    `# ${page.heading.replaceAll("\n", " ")}`,
    `> ${page.subtitle}`,
    ...(page.documentId ? blocks : guide),
  ].join("\n\n")}\n`;
}

export function renderMetadata(html: string, locale: Locale, documentId?: string) {
  const page = pageMetadata(locale, documentId);
  const url = new URL(page.path, siteUrl).href;
  const image = new URL(page.imagePath, siteUrl).href;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": page.documentId ? "CreativeWork" : "WebSite",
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
        `<link rel="alternate" hreflang="${language === "zh" ? "zh-CN" : "en"}" href="${new URL(pagePath(language, page.documentId), siteUrl).href}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${new URL(pagePath("en", page.documentId), siteUrl).href}" />`,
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
    .replaceAll("%THEME_LIGHT%", themeColor())
    .replaceAll("%THEME_DARK%", themeColor("dark"))
    .replace(
      /(['"])__THEME_KEY__\1/,
      JSON.stringify(content.site.themeKey).replaceAll("<", "\\u003c"),
    );
}
