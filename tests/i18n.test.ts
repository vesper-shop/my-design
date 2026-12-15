// @vitest-environment jsdom
import { act, createElement } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vite-plus/test";
import { setLocale } from "../src/lib/i18n";
import content from "../src/content/showcase.json";
import App from "../src/App";
import { useTheme } from "../src/lib/theme";
import english from "../src/content/showcase.json";
import chinese from "../src/content/showcase.zh.json";
import documents from "../src/content/documents.zh.json";
import { pageMetadata, resolvePage } from "../src/lib/metadata";

function ThemeControl() {
  const { dark, toggle } = useTheme();
  return createElement("button", { onClick: toggle }, dark ? "Dark" : "Light");
}

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => Object.assign(new EventTarget(), { matches: false }));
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
  fireEvent.click(screen.getByText(english.interactions.summary));
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Mira" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Keep my draft." } });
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
  expect(localStorage.getItem("my-design:locale")).toBe("zh");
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
    if (saved) localStorage.setItem("my-design:locale", saved);
    history.replaceState(null, "", path);
    vi.spyOn(window.navigator, "languages", "get").mockReturnValue(languages);
    vi.resetModules();
    const restored = await import("../src/lib/i18n");
    restored.syncLocaleMetadata();
    expect(document.documentElement.lang).toBe(expected);
    expect(location.pathname).toBe(address);
    expect(localStorage.getItem("my-design:locale")).toBe(saved);
    act(() => restored.setLocale("en"));
  },
);

it("follows system changes until the user explicitly chooses a theme", () => {
  const query = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal("matchMedia", () => query);
  const removeListener = vi.spyOn(query, "removeEventListener");
  const { unmount } = render(createElement(ThemeControl));
  act(() => {
    document.documentElement.style.setProperty("--color-background", "#1c201f");
    query.matches = true;
    query.dispatchEvent(new Event("change"));
  });
  expect(screen.getByRole("button").textContent).toBe("Dark");
  expect(document.documentElement.classList.contains("dark")).toBe(true);
  expect(document.querySelector('meta[name="theme-color"]')?.getAttribute("content")).toBe(
    "#1c201f",
  );
  document.documentElement.style.setProperty("--color-background", "#f6f6f2");
  fireEvent.click(screen.getByRole("button"));
  expect(document.querySelector('meta[name="theme-color"]')?.getAttribute("content")).toBe(
    "#f6f6f2",
  );
  expect(localStorage.getItem(content.site.themeKey)).toBe("light");
  act(() => {
    query.dispatchEvent(new Event("change"));
  });
  expect(screen.getByRole("button").textContent).toBe("Light");
  act(() => {
    vi.runAllTimers();
  });
  expect(document.documentElement.classList.contains("theme-switching")).toBe(false);
  unmount();
  expect(removeListener).toHaveBeenCalledWith("change", expect.any(Function));
});

it("keeps manual switching usable when theme storage is unavailable", () => {
  const query = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal("matchMedia", () => query);
  document.documentElement.classList.add("dark");
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Blocked", "SecurityError");
  });
  render(createElement(ThemeControl));
  fireEvent.click(screen.getByRole("button", { name: "Dark" }));
  expect(screen.getByRole("button").textContent).toBe("Light");
  expect(document.documentElement.classList.contains("dark")).toBe(false);
});

it("links the sidebar to the design page and its chapters", () => {
  render(createElement(App));
  expect(screen.getByRole("navigation", { name: english.navigation.label })).toBeDefined();
  expect(
    screen.getByRole("link", { name: english.navigation.design }).getAttribute("aria-current"),
  ).toBe("page");
  for (const chapter of english.sections) {
    expect(screen.getByRole("link", { name: chapter.label }).getAttribute("href")).toBe(
      `#${chapter.id}`,
    );
  }
  fireEvent.click(screen.getByRole("button", { name: english.toolbar.switchLanguage }));
  expect(screen.getByRole("link", { name: chinese.navigation.design }).getAttribute("href")).toBe(
    "/zh/",
  );
});

it("resolves localized sharing routes and preserves legacy document links", () => {
  expect(resolvePage("/zh/documents/essay/")).toEqual({ locale: "zh", documentId: "essay" });
  expect(resolvePage("/", "?document=report")).toEqual({ locale: "en", documentId: "report" });
  expect(resolvePage("/documents/unknown/").documentId).toBeUndefined();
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
  expect(document.title).toBe(pageMetadata("zh", "essay").title);
  history.replaceState(null, "", "/");
});

it("ignores document queries away from the page root", () => {
  expect(resolvePage("/other/documents/essay/").documentId).toBeUndefined();
  expect(resolvePage("/zh/", "?document=essay")).toEqual({ locale: "zh", documentId: "essay" });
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
