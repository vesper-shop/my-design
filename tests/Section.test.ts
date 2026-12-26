// @vitest-environment jsdom
import { act, createElement, Fragment } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vite-plus/test";
import { setLocale } from "../src/lib/i18n";
import content from "../src/content/showcase.json";
import chineseContent from "../src/content/showcase.zh.json";
import chineseComponents from "../src/content/components.zh.json";
import { library } from "../src/content/library";
import { pageMetadata } from "../src/lib/metadata";
import { loadPage } from "../src/lib/pages";
import { Section } from "../src/components/Section";
import DesignEntry from "../src/DesignEntry";
import english from "../src/content/documents.json";
import chinese from "../src/content/documents.zh.json";

beforeEach(() => {
  setLocale("en");
  vi.useFakeTimers();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  setLocale("en");
});

it("renders every chapter in order under its own anchor and heading", () => {
  render(
    createElement(
      Fragment,
      null,
      ...content.sections.map((section) =>
        createElement(Section, { key: section.id, id: section.id, children: section.description }),
      ),
    ),
  );
  expect(screen.getAllByRole("region").map(({ id }) => id)).toEqual(
    content.sections.map(({ id }) => id),
  );
  for (const section of content.sections) {
    expect(screen.getByRole("region", { name: section.title }).id).toBe(section.id);
  }
});

it("keeps a document's content, metadata and print action aligned after changing language", () => {
  document.head.innerHTML = '<meta name="description" content="">';
  history.replaceState(null, "", "/documents/essay/");
  const print = vi.spyOn(window, "print").mockImplementation(() => {});
  render(createElement(DesignEntry));
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(english.documents[0].title);
  act(() => setLocale("zh"));
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(chinese.documents[0].title);
  expect(document.title).toContain(chinese.documents[0].title);
  expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(
    chinese.documents[0].subtitle,
  );
  fireEvent.click(screen.getByRole("button", { name: chinese.labels.print }));
  expect(print).toHaveBeenCalledOnce();
  history.replaceState(null, "", "/");
});

it("switches between the guide and the component library in the sidebar", async () => {
  // jsdom has no layout to scroll.
  Element.prototype.scrollIntoView = () => {};
  await loadPage("components/dialog");
  history.replaceState(null, "", "/zh/components/dialog/");
  setLocale("zh");
  render(createElement(DesignEntry));
  const areas = within(
    screen.getByRole("navigation", { name: chineseContent.navigation.areas.label }),
  ).getAllByRole("link");
  expect(areas.map((link) => link.getAttribute("href"))).toEqual(["/zh/", "/zh/components/"]);
  expect(areas[1].getAttribute("aria-current")).toBe("page");
  const links = within(
    screen.getByRole("navigation", { name: chineseContent.navigation.areas.components }),
  ).getAllByRole("link");
  expect(links.map((link) => link.textContent)).toEqual(library.map(({ name }) => name));
  expect(
    links.filter((link) => link.hasAttribute("aria-current")).map((link) => link.textContent),
  ).toEqual(["Dialog"]);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Dialog");
  for (const name of chineseComponents.components.dialog.examples) {
    expect(screen.getByRole("heading", { level: 2, name })).toBeDefined();
  }
  expect(document.title).toBe(pageMetadata("zh", "components/dialog").title);
  history.replaceState(null, "", "/");
});
