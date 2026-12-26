// @vitest-environment jsdom
import { act, createElement } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vite-plus/test";
import { setLocale } from "../src/lib/i18n";
import content from "../src/content/showcase.json";
import components from "../src/content/components.json";
import { library } from "../src/content/library";
import assert from "node:assert/strict";
import { downloadText } from "../src/lib/download";
import { Comments } from "../src/components/Comments";
import { ContentStates } from "../src/components/ContentStates";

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

function write(field: HTMLElement, value: string) {
  return act(async () => fireEvent.input(field, { target: { value } }));
}

it("validates a comment, focuses the first error and submits one reply while pending", async () => {
  const c = content.interactions;
  render(createElement(Comments));
  fireEvent.click(screen.getByRole("button", { name: c.submit }));
  const name = screen.getByLabelText("Name");
  expect(document.activeElement).toBe(name);
  expect(name.getAttribute("aria-invalid")).toBe("true");
  await write(name, "   ");
  expect(name.getAttribute("aria-invalid")).toBe("true");
  await write(name, " Mira ");
  expect(name.getAttribute("aria-invalid")).toBeNull();
  const email = screen.getByLabelText("Email");
  await write(email, "mira@");
  expect(screen.getByText(c.invalidEmail)).toBeDefined();
  await write(email, "mira@example.com");
  expect(screen.queryByText(c.invalidEmail)).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Reply: Ren" }));
  const message = screen.getByLabelText("Message");
  expect(document.activeElement).toBe(message);
  await write(message, "A new reply.");
  const form = message.closest("form");
  assert.ok(form);
  fireEvent.submit(form);
  expect(screen.getByRole("button", { name: c.pending }).hasAttribute("disabled")).toBe(true);
  fireEvent.submit(form);
  act(() => {
    vi.advanceTimersByTime(500);
  });
  expect(screen.getAllByText("A new reply.")).toHaveLength(1);
  expect(screen.getByLabelText("Message")).toHaveProperty("value", "");
  expect(screen.getByText(c.success)).toBeDefined();
  expect(screen.queryByText("mira@example.com")).toBeNull();
});

it("does not let a stale retry overwrite a subsequently selected empty state", () => {
  render(createElement(ContentStates));
  fireEvent.click(screen.getByRole("radio", { name: "Error" }));
  fireEvent.click(screen.getByRole("button", { name: content.stateDemo.retry }));
  expect(screen.getByText(content.stateDemo.loading)).toBeDefined();
  fireEvent.click(screen.getByRole("radio", { name: "Empty" }));
  act(() => {
    vi.advanceTimersByTime(500);
  });
  expect(screen.getByText(content.stateDemo.empty)).toBeDefined();
  fireEvent.click(screen.getByRole("radio", { name: "Error" }));
  fireEvent.click(screen.getByRole("button", { name: content.stateDemo.retry }));
  act(() => {
    vi.advanceTimersByTime(500);
  });
  expect(screen.getByText(content.stateDemo.ready)).toBeDefined();
});

it("downloads a Markdown file and releases its temporary URL after the click", () => {
  vi.useFakeTimers();
  const createObjectURL = vi.fn(() => "blob:conversation");
  const revokeObjectURL = vi.fn();
  vi.stubGlobal("URL", { createObjectURL, revokeObjectURL });
  const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
    this: HTMLAnchorElement,
  ) {
    expect(this.download).toBe("conversation.md");
    expect(this.href).toBe("blob:conversation");
  });
  downloadText("## A thought\n\nKeep this.", "conversation.md");
  expect(click).toHaveBeenCalledOnce();
  expect(createObjectURL).toHaveBeenCalledWith(
    expect.objectContaining({ type: "text/markdown;charset=utf-8" }),
  );
  expect(revokeObjectURL).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1000);
  expect(revokeObjectURL).toHaveBeenCalledWith("blob:conversation");
});

it("gives every component a file, a text in both languages and a demo for each example", () => {
  const parts = import.meta.glob<Record<string, unknown>>("../src/components/ui/*.tsx", {
    eager: true,
  });
  const demos = import.meta.glob<unknown[]>("../src/demos/*.tsx", {
    eager: true,
    import: "default",
  });
  const ids = library.map(({ id }) => id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(Object.keys(components.components)).toEqual(ids);
  for (const [folder, files] of [
    ["components/ui", parts],
    ["demos", demos],
  ] as const) {
    expect(new Set(Object.keys(files))).toEqual(
      new Set(ids.map((id) => `../src/${folder}/${id}.tsx`)),
    );
  }
  expect([...new Set(library.map(({ group }) => group))]).toEqual(Object.keys(components.groups));
  for (const { id, props, usage } of library) {
    expect(components.components[id].examples, `Examples of ${id}`).toHaveLength(
      demos[`../src/demos/${id}.tsx`].length,
    );
    expect(components.components[id].props, `Props of ${id}`).toHaveLength(props.length);
    const imports = [...usage.matchAll(/import \{([^}]+)\} from "@\/components\/ui\/([\w-]+)"/g)];
    expect(imports.map(([, , file]) => file)).toContain(id);
    for (const [, names, file] of imports) {
      for (const name of names
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean)) {
        expect(parts[`../src/components/ui/${file}.tsx`], `Usage of ${id}`).toHaveProperty(name);
      }
    }
  }
});
