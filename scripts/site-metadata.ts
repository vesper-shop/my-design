import content from "../src/content/showcase.json" with { type: "json" };
import chinese from "../src/content/showcase.zh.json" with { type: "json" };
import englishDocuments from "../src/content/documents.json" with { type: "json" };
import chineseDocuments from "../src/content/documents.zh.json" with { type: "json" };
import componentText from "../src/content/components.json" with { type: "json" };
import chineseComponentText from "../src/content/components.zh.json" with { type: "json" };
import { library } from "../src/content/library.ts";
import { findComponent, pageMetadata, pagePath } from "../src/lib/metadata.ts";
import type { Locale } from "../src/lib/metadata.ts";
import { themeKey } from "../src/lib/storage.ts";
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

function readableText(locale: Locale, page: ReturnType<typeof pageMetadata>) {
  const { sections, principles, colors, typography } = locale === "zh" ? chinese : content;
  const blocks = [
    `<h1>${escapeHtml(page.heading)}</h1>`,
    `<p>${escapeHtml(page.subtitle)}</p>`,
    ...(page.route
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
            .map(({ token, role }) => `<li>${escapeHtml(`${token}: ${role}`)}</li>`)
            .join("")}</ul>`,
        ]),
  ];
  return `<noscript><main>${blocks.join("")}</main></noscript>`;
}

function componentBlocks(locale: Locale, route: string) {
  const { labels, groups, components } = locale === "zh" ? chineseComponentText : componentText;
  if (route === "components")
    return Object.entries(groups).flatMap(([group, title]) => [
      `## ${title}`,
      library
        .filter((item) => item.group === group)
        .map(
          ({ id, name }) =>
            `- [${name}](${new URL(pagePath(locale, `components/${id}`), siteUrl).href}): ${components[id].description}`,
        )
        .join("\n"),
    ]);
  const component = findComponent(route);
  if (!component) return [];
  const { props } = components[component.id];
  return [
    `## ${labels.usage}\n\n\`\`\`tsx\n${component.usage}\n\`\`\``,
    `## ${labels.props}\n\n${
      component.props.length
        ? component.props
            .map(
              (prop, index) =>
                `- \`${prop.name}\`: \`${prop.type}\`${"default" in prop ? ` = \`${prop.default}\`` : ""}. ${props[index]}`,
            )
            .join("\n")
        : labels.noProps
    }`,
  ];
}

export function renderMarkdown(locale: Locale, route = "") {
  const page = pageMetadata(locale, route);
  const { sections, principles, colors, typography, typeRules, patterns } =
    locale === "zh" ? chinese : content;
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
    ...typeRules.map(({ title, text }) => ({ section: "typography", title, text })),
    ...Object.values(patterns).map(({ title, text, avoid }) => ({
      section: "patterns",
      title,
      text: `${text}\n\n${avoid}`,
    })),
  ];
  const guide = [
    ...sections.flatMap(({ id, title, description }) => [
      `## ${title}\n\n${description}`,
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
  ];
  return `${[
    `# ${page.heading.replaceAll("\n", " ")}`,
    `> ${page.subtitle}`,
    ...(route ? [...componentBlocks(locale, route), ...blocks] : guide),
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
