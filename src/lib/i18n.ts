import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import english from "../content/showcase.json";
import chinese from "../content/showcase.zh.json";
import englishDocuments from "../content/documents.json";
import chineseDocuments from "../content/documents.zh.json";
import englishComponents from "../content/components.json";
import chineseComponents from "../content/components.zh.json";
import type { ComponentId } from "../content/library";

import { pageMetadata, pagePath, resolvePage } from "./metadata";
import { loadPage } from "./pages";
import { getInitialLocale } from "./locale";
import type { Locale } from "./locale";
import { localeKey, savePreference } from "./storage";
export type { Locale } from "./locale";

let locale = getInitialLocale();
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
export function setLocale(next: Locale) {
  locale = next;
  savePreference(localeKey, next);
  syncLocaleMetadata();
  listeners.forEach((listener) => listener());
}
/** Moves between pages of this site without a reload. Other browsers follow the links as usual. */
export function followSiteLinks() {
  if (!("navigation" in window)) return;
  window.navigation.addEventListener("navigate", (event) => {
    const { style } = document.documentElement;
    style.scrollBehavior = "";
    if (!event.canIntercept || event.hashChange || event.downloadRequest !== null) return;
    if (event.navigationType !== "push" && event.navigationType !== "traverse") return;
    const { pathname, search } = new URL(event.destination.url);
    const page = resolvePage(pathname, search);
    if (pagePath(page.locale, page.route) !== pathname) return;
    // Only links within a page scroll smoothly. A new page opens at its position at once.
    style.scrollBehavior = "auto";
    event.intercept({
      handler: async () => {
        // After a deployment the file this build asks for is gone, and a reload gets the new one.
        await loadPage(page.route).catch(() => location.reload());
        flushSync(() => setLocale(page.locale));
      },
    });
  });
}
export function syncLocaleMetadata() {
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  const { route } = resolvePage(location.pathname, location.search);
  const page = pageMetadata(locale, route);
  const canonical = document.querySelector('link[rel="canonical"]');
  const base = canonical?.getAttribute("href") ?? location.origin;
  const url = new URL(page.path, base).href;
  const image = new URL(page.imagePath, base).href;
  document.title = page.title;
  canonical?.setAttribute("href", url);
  for (const [selector, value] of [
    [
      'meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]',
      page.description,
    ],
    ['meta[property="og:title"], meta[name="twitter:title"]', page.title],
    ['meta[property="og:image:alt"], meta[name="twitter:image:alt"]', page.imageAlt],
    ['meta[property="og:image"], meta[name="twitter:image"]', image],
    ['meta[property="og:url"]', url],
    ['meta[property="og:locale"]', page.ogLocale],
    ['meta[property="og:locale:alternate"]', locale === "zh" ? "en_US" : "zh_CN"],
  ]) {
    document
      .querySelectorAll(selector)
      .forEach((element) => element.setAttribute("content", value));
  }
  for (const language of ["en", "zh"] satisfies Locale[]) {
    document
      .querySelector(`link[hreflang="${language === "zh" ? "zh-CN" : "en"}"]`)
      ?.setAttribute("href", new URL(pagePath(language, route), base).href);
  }
  document
    .querySelector('link[hreflang="x-default"]')
    ?.setAttribute("href", new URL(pagePath("en", route), base).href);
  const address = new URL(location.href);
  address.pathname = page.path;
  address.searchParams.delete("document");
  if (address.href !== location.href) history.replaceState(history.state, "", address);
}
export function useRoute() {
  return useSyncExternalStore(
    subscribe,
    () => resolvePage(location.pathname, location.search).route,
  );
}
export function useLocale() {
  return useSyncExternalStore<Locale>(subscribe, () => locale);
}
export function useContent(): typeof english {
  return useLocale() === "zh" ? chinese : english;
}
export function useDocuments(): typeof englishDocuments {
  return useLocale() === "zh" ? chineseDocuments : englishDocuments;
}
export function useComponents(): typeof englishComponents {
  return useLocale() === "zh" ? chineseComponents : englishComponents;
}
export function useDemo<Id extends ComponentId>(
  id: Id,
): (typeof englishComponents)["components"][Id]["demo"] {
  return useComponents().components[id].demo;
}
