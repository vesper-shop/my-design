// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@solidjs/testing-library";
import { afterEach, beforeEach, expect, it, vi } from "vite-plus/test";
import { setLocale } from "../src/lib/i18n";
import content from "../src/content/showcase.json";
import { Bookmark, Plus } from "@lucide/solid";
import { IconButton } from "@my-design/ui/icon-button";
import { Patterns } from "../src/components/Patterns";
import { CodeBlock } from "@my-design/ui/code-block";
import { TypographyStudy } from "../src/components/TypographyStudy";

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

it("names an icon-only action by its tooltip and hides the drawing", () => {
  render(() => <IconButton icon={Bookmark} label="Save note" aria-pressed="true" />);
  const button = screen.getByRole("button", { name: "Save note", pressed: true });
  expect(button.getAttribute("type")).toBe("button");
  expect(button.textContent).toBe("");
  expect(button.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
});

it("preserves native submit and disabled behavior", () => {
  render(() => <IconButton icon={Plus} label="Create collection" type="submit" disabled />);
  const button = screen.getByRole("button", { name: "Create collection" });
  expect(button.getAttribute("type")).toBe("submit");
  expect(button.hasAttribute("disabled")).toBe(true);
});

it("labels every example action in visible text", () => {
  render(() => <Patterns />);
  const { save, reset, disabled, submit } = content.examples;
  for (const label of [save, reset, disabled, submit]) {
    expect(screen.getByRole("button", { name: label }).textContent).toBe(label);
  }
});

it("copies the original code and exposes a recoverable clipboard failure", async () => {
  const writeText = vi
    .fn()
    .mockResolvedValueOnce(undefined)
    .mockRejectedValueOnce(new Error("Denied"));
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const code = "first line\n\nlast line";
  render(() => (
    <CodeBlock title="Example" code={code} highlightLines={[1]} labels={content.labels} />
  ));
  fireEvent.click(screen.getByRole("button", { name: content.labels.copy }));
  expect(writeText).toHaveBeenCalledWith(code);
  const status = screen.getByRole("status");
  await vi.waitFor(() => expect(status.textContent).toBe(content.labels.copied));
  fireEvent.click(screen.getByRole("button", { name: content.labels.copy }));
  await vi.waitFor(() => expect(status.textContent).toBe(content.labels.copyFailed));
});

it("switches A/B views while preserving identical reading content", () => {
  render(() => <TypographyStudy values={{}} />);
  expect(screen.getAllByRole("article")).toHaveLength(2);
  fireEvent.click(screen.getByRole("radio", { name: content.comparison.reading }));
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByRole("article").textContent).toContain(content.comparison.paragraphs[0]);
  fireEvent.click(screen.getByRole("radio", { name: content.comparison.everyday }));
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByRole("article").textContent).toContain(content.comparison.paragraphs[0]);
  fireEvent.click(screen.getByRole("radio", { name: content.comparison.both }));
  expect(screen.getAllByRole("article")).toHaveLength(2);
});

it("validates collection names and resets a saved note", async () => {
  const c = content.examples;
  render(() => <Patterns />);
  const field = screen.getByLabelText(c.inputLabel);
  for (const blank of ["", "   "]) {
    fireEvent.input(field, { target: { value: blank } });
    fireEvent.click(screen.getByRole("button", { name: c.submit }));
    expect(field.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText(c.empty)).toBeDefined();
  }
  fireEvent.input(field, { target: { value: "  Notes  " } });
  await vi.waitFor(() => expect(screen.queryByText(c.empty)).toBeNull());
  fireEvent.click(screen.getByRole("button", { name: c.submit }));
  expect(screen.getByText(`${c.created} Notes`).textContent).toBe(`${c.created} Notes`);
  fireEvent.click(screen.getByRole("button", { name: c.save }));
  expect(screen.getByRole("button", { name: c.save }).getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(screen.getByRole("button", { name: c.reset }));
  expect(screen.getByRole("button", { name: c.save }).getAttribute("aria-pressed")).toBe("false");
});
