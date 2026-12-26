// @vitest-environment jsdom
import { act, createElement } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vite-plus/test";
import { setLocale } from "../src/lib/i18n";
import App from "../src/App";
import { localeKey, themeKey } from "../src/lib/storage";
import english from "../src/content/showcase.json";
import chinese from "../src/content/showcase.zh.json";
import documents from "../src/content/documents.zh.json";
import englishComponents from "../src/content/components.json";
import { library } from "../src/content/library";
import { pageMetadata, pagePath, resolvePage, sharingPages } from "../src/lib/metadata";

beforeEach(() => {
  document.documentElement.style.setProperty("--color-accent", "#526682");
  document.documentElement.className = "";
  localStorage.clear();
  history.replaceState(null, "", "/");
  setLocale("en");
  document.head.innerHTML = `<meta name="description" content="">
    <meta property="og:title"><meta property="og:description"><meta property="og:locale">
    <meta property="og:image:alt"><meta name="twitter:title"><meta name="twitter:description">
    <meta name="twitter:image:alt"><meta name="theme-color">`;
  vi.useFakeTimers();
});
afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("style");
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  setLocale("en");
});

it("changes live copy and metadata without discarding a comment draft", () => {
  render(createElement(App));
  expect(screen.getAllByText("#526682").length).toBeGreaterThan(0);
  for (const section of english.sections) {
    expect(screen.getByRole("region", { name: section.title })).toBeDefined();
  }
  fireEvent.input(screen.getByLabelText("Name"), { target: { value: "Mira" } });
  fireEvent.input(screen.getByLabelText("Message"), { target: { value: "Keep my draft." } });
  fireEvent.click(screen.getByRole("button", { name: english.toolbar.switchLanguage }));
  expect(screen.getByLabelText(chinese.interactions.fields[0].label)).toBe(
    screen.getByDisplayValue("Mira"),
  );
  expect(screen.getByLabelText(chinese.interactions.fields[2].label)).toBe(
    screen.getByDisplayValue("Keep my draft."),
  );
  expect(screen.getByText(chinese.interactions.comments[0].body)).toBeDefined();
  expect(
    screen.getByRole("link", { name: documents.documents[0].label }).getAttribute("href"),
  ).toBe("/zh/documents/essay/");
  expect(document.documentElement.lang).toBe("zh-CN");
  expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(
    chinese.site.metadata,
  );
  expect(localStorage.getItem(localeKey)).toBe("zh");
  expect(document.title).toBe(`${chinese.site.name} — ${chinese.site.title.replaceAll("\n", " ")}`);
  expect(document.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe(
    document.title,
  );
  expect(document.querySelector('meta[property="og:locale"]')?.getAttribute("content")).toBe(
    "zh_CN",
  );
  expect(document.querySelector('meta[name="twitter:description"]')?.getAttribute("content")).toBe(
    chinese.site.metadata,
  );
  fireEvent.click(screen.getByRole("button", { name: chinese.toolbar.switchLanguage }));
  expect(screen.getByLabelText("Message")).toBe(screen.getByDisplayValue("Keep my draft."));
  expect(document.documentElement.lang).toBe("en");
  expect(document.querySelector('meta[property="og:locale"]')?.getAttribute("content")).toBe(
    "en_US",
  );
  expect(document.querySelector('meta[name="twitter:image:alt"]')?.getAttribute("content")).toBe(
    pageMetadata("en").imageAlt,
  );
});

it.each([
  { languages: ["zh-CN", "en-US"], saved: null, path: "/", expected: "zh-CN", address: "/zh/" },
  { languages: ["zh-TW"], saved: null, path: "/", expected: "zh-CN", address: "/zh/" },
  { languages: ["en-GB", "zh-CN"], saved: null, path: "/", expected: "en", address: "/" },
  { languages: ["fr-FR", "zh-CN"], saved: null, path: "/", expected: "zh-CN", address: "/zh/" },
  { languages: ["ja-JP"], saved: null, path: "/", expected: "en", address: "/" },
  { languages: ["zh-CN"], saved: "en", path: "/", expected: "en", address: "/" },
  { languages: ["en-US"], saved: "zh", path: "/", expected: "zh-CN", address: "/zh/" },
  { languages: ["en-US"], saved: "en", path: "/zh/", expected: "zh-CN", address: "/zh/" },
  { languages: ["zh-CN"], saved: "invalid", path: "/", expected: "zh-CN", address: "/zh/" },
])(
  "selects the initial language from the URL, saved choice and system preferences: $languages / $saved / $path",
  async ({ languages, saved, path, expected, address }) => {
    localStorage.clear();
    if (saved) localStorage.setItem(localeKey, saved);
    history.replaceState(null, "", path);
    vi.spyOn(window.navigator, "languages", "get").mockReturnValue(languages);
    vi.resetModules();
    const restored = await import("../src/lib/i18n");
    restored.syncLocaleMetadata();
    expect(document.documentElement.lang).toBe(expected);
    expect(location.pathname).toBe(address);
    expect(localStorage.getItem(localeKey)).toBe(saved);
    act(() => restored.setLocale("en"));
  },
);

it("switches and saves the theme", () => {
  render(createElement(App));
  document.documentElement.style.setProperty("--color-background", "#151412");
  const themes = within(screen.getByRole("radiogroup", { name: english.toolbar.theme }));
  const light = themes.getByRole("radio", { name: english.toolbar.light });
  const dark = themes.getByRole("radio", { name: english.toolbar.dark });
  expect(light.getAttribute("aria-checked")).toBe("true");
  fireEvent.click(dark);
  expect(dark.getAttribute("aria-checked")).toBe("true");
  expect(document.documentElement.classList.contains("dark")).toBe(true);
  expect(document.querySelector('meta[name="theme-color"]')?.getAttribute("content")).toBe(
    "#151412",
  );
  expect(localStorage.getItem(themeKey)).toBe("dark");
  act(() => {
    vi.advanceTimersToNextFrame();
  });
  expect(document.documentElement.classList.contains("theme-switching")).toBe(false);
  fireEvent.click(light);
  expect(document.documentElement.classList.contains("dark")).toBe(false);
  expect(localStorage.getItem(themeKey)).toBe("light");
});

it("switches the theme when browser storage is blocked", () => {
  render(createElement(App));
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Blocked", "SecurityError");
  });
  const dark = screen.getByRole("radio", { name: english.toolbar.dark });
  fireEvent.click(dark);
  expect(document.documentElement.classList.contains("dark")).toBe(true);
  expect(dark.getAttribute("aria-checked")).toBe("true");
});

it("links the sidebar to every chapter", () => {
  render(createElement(App));
  expect(screen.getByRole("navigation", { name: english.navigation.areas.design })).toBeDefined();
  for (const chapter of english.sections) {
    expect(screen.getByRole("link", { name: chapter.title }).getAttribute("href")).toBe(
      `#${chapter.id}`,
    );
  }
  fireEvent.click(screen.getByRole("button", { name: english.toolbar.switchLanguage }));
  expect(screen.getByRole("link", { name: chinese.site.name }).getAttribute("href")).toBe("/zh/");
});

it("resolves every published page to its own route", () => {
  expect(sharingPages).toHaveLength(2 * (1 + 1 + library.length + documents.documents.length));
  for (const { locale, route, path } of sharingPages) {
    expect(pagePath(locale, route)).toBe(path);
    expect(resolvePage(path)).toEqual({ locale, route });
  }
  expect(resolvePage("/zh/components/dialog/")).toEqual({
    locale: "zh",
    route: "components/dialog",
  });
  expect(pageMetadata("en", "components/dialog")).toMatchObject({
    title: `Dialog — ${english.site.name}`,
    description: englishComponents.components.dialog.description,
    imagePath: "/og/en-components.png",
  });
});

it("preserves legacy document links and sends unknown addresses to the guide", () => {
  expect(resolvePage("/", "?document=report")).toEqual({ locale: "en", route: "documents/report" });
  for (const path of ["/documents/unknown/", "/components/unknown/", "/zh/other/"]) {
    expect(resolvePage(path).route).toBe("");
  }
});

it("updates the share URL and metadata while retaining query parameters and hash", () => {
  history.replaceState(null, "", "/documents/essay/?source=link#section");
  document.head.innerHTML +=
    '<link rel="canonical" href="https://design.kawa.ee/documents/essay/"><meta property="og:image"><meta property="og:url">';
  setLocale("zh");
  expect(location.pathname).toBe("/zh/documents/essay/");
  expect(location.search).toBe("?source=link");
  expect(location.hash).toBe("#section");
  expect(document.querySelector('meta[property="og:image"]')?.getAttribute("content")).toBe(
    "https://design.kawa.ee/og/zh-essay.png",
  );
  expect(document.title).toBe(pageMetadata("zh", "documents/essay").title);
  history.replaceState(null, "", "/");
});

it("ignores document queries away from the page root", () => {
  expect(resolvePage("/other/documents/essay/").route).toBe("");
  expect(resolvePage("/components/", "?document=essay").route).toBe("components");
  expect(resolvePage("/zh/", "?document=essay")).toEqual({
    locale: "zh",
    route: "documents/essay",
  });
});

it("loads and switches locale when browser storage is blocked", async () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new DOMException("Blocked", "SecurityError");
  });
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Blocked", "SecurityError");
  });
  vi.spyOn(window.navigator, "languages", "get").mockReturnValue(["zh-CN"]);
  vi.resetModules();
  const restored = await import("../src/lib/i18n");
  restored.syncLocaleMetadata();
  expect(document.documentElement.lang).toBe("zh-CN");
  restored.setLocale("en");
  expect(document.documentElement.lang).toBe("en");
  expect(location.pathname).toBe("/");
});

it("does not suppress unexpected locale persistence errors", async () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new TypeError("Unexpected storage failure");
  });
  vi.resetModules();
  await expect(import("../src/lib/i18n")).rejects.toThrow("Unexpected storage failure");
});

it("keeps locale switching usable when storage is full", () => {
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Full", "QuotaExceededError");
  });
  setLocale("zh");
  expect(document.documentElement.lang).toBe("zh-CN");
});
