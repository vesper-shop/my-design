import english from "../content/showcase.json" with { type: "json" };
import chinese from "../content/showcase.zh.json" with { type: "json" };
import englishDocuments from "../content/documents.json" with { type: "json" };
import chineseDocuments from "../content/documents.zh.json" with { type: "json" };
import englishComponents from "../content/components.json" with { type: "json" };
import chineseComponents from "../content/components.zh.json" with { type: "json" };
import { library } from "../content/library.ts";

import type { Locale } from "./locale";
export type { Locale } from "./locale";

const routes = [
  "",
  "components",
  ...library.map(({ id }) => `components/${id}`),
  ...englishDocuments.documents.map(({ id }) => `documents/${id}`),
];

export function pagePath(locale: Locale, route = "") {
  return `${locale === "zh" ? "/zh/" : "/"}${route && `${route}/`}`;
}

export function resolvePage(pathname: string, search = "") {
  const parts = pathname.split("/").filter(Boolean);
  const locale: Locale = parts[0] === "zh" ? "zh" : "en";
  const path = (locale === "zh" ? parts.slice(1) : parts).join("/");
  const sharedDocument = path ? null : new URLSearchParams(search).get("document");
  const route = sharedDocument ? `documents/${sharedDocument}` : path;
  return { locale, route: routes.includes(route) ? route : "" };
}

export function findComponent(route: string) {
  return library.find(({ id }) => route === `components/${id}`);
}

function pageText(locale: Locale, route: string) {
  const { site } = locale === "zh" ? chinese : english;
  const { documents } = locale === "zh" ? chineseDocuments : englishDocuments;
  const { labels, components } = locale === "zh" ? chineseComponents : englishComponents;
  const component = findComponent(route);
  if (component) {
    const { description } = components[component.id];
    return { heading: component.name, subtitle: description, description, image: "components" };
  }
  if (route === "components")
    return {
      heading: labels.title,
      subtitle: labels.description,
      description: labels.description,
      image: "components",
    };
  const sample = documents.find(({ id }) => route === `documents/${id}`);
  if (sample)
    return {
      heading: sample.title,
      subtitle: sample.subtitle,
      description: sample.subtitle,
      image: sample.id,
    };
  return {
    heading: site.title,
    subtitle: site.description,
    description: site.metadata,
    image: "home",
  };
}

export function pageMetadata(locale: Locale, route = "") {
  const { site } = locale === "zh" ? chinese : english;
  const { heading, subtitle, description, image } = pageText(locale, route);
  // The component pages share one image.
  const imageHeading = image === "components" ? pageText(locale, "components").heading : heading;
  return {
    locale,
    route,
    path: pagePath(locale, route),
    title: route ? `${heading} — ${site.name}` : `${site.name} — ${heading}`,
    heading,
    subtitle,
    description,
    siteName: site.name,
    imageHeading,
    imageAlt: `${site.imageAlt} ${imageHeading}`,
    imagePath:
      locale === "en" && image === "home" ? "/opengraph-image.png" : `/og/${locale}-${image}.png`,
    ogLocale: locale === "zh" ? "zh_CN" : "en_US",
  };
}

export const sharingPages = (["en", "zh"] satisfies Locale[]).flatMap((locale) =>
  routes.map((route) => pageMetadata(locale, route)),
);
