// @vitest-environment jsdom
import { act, createElement } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, expect, it, vi } from "vite-plus/test";
import { setLocale } from "../src/lib/i18n";
import content from "../src/content/showcase.json";
import assert from "node:assert/strict";
import { validateComment, downloadText } from "../src/lib/examples";
import { InteractionExamples } from "../src/components/InteractionExamples";
import { Specimens } from "../src/components/Specimens";

beforeAll(() => {
  // jsdom does not implement modal dialogs yet.
  Object.assign(HTMLDialogElement.prototype, {
    showModal(this: HTMLDialogElement) {
      this.open = true;
    },
    close(this: HTMLDialogElement) {
      this.open = false;
      this.dispatchEvent(new Event("close"));
    },
  });
});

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

it("rejects whitespace-only fields before adding a comment", () => {
  expect(validateComment({ name: "  ", email: "\t", message: "\n" })).toEqual({
    name: "required",
    email: "required",
    message: "required",
  });
});

it("distinguishes malformed email from missing content", () => {
  expect(validateComment({ name: "Mira", email: "mira@", message: "A quiet note." })).toEqual({
    name: "",
    email: "email",
    message: "",
  });
});

it("accepts surrounding whitespace without changing the draft", () => {
  const draft = { name: " Mira ", email: " mira+notes@example.com ", message: " A quiet note. " };
  const original = { ...draft };
  expect(Object.values(validateComment(draft)).every((error) => !error)).toBe(true);
  expect(draft).toEqual(original);
});

it("validates a comment, focuses the first error and submits one reply while pending", () => {
  const c = content.interactions;
  render(createElement(InteractionExamples));
  fireEvent.click(screen.getByText(c.summary));
  fireEvent.click(screen.getByRole("button", { name: c.submit }));
  const name = screen.getByLabelText("Name");
  expect(document.activeElement).toBe(name);
  expect(name.getAttribute("aria-invalid")).toBe("true");
  fireEvent.change(name, { target: { value: "Mira" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "mira@example.com" } });
  fireEvent.click(screen.getByRole("button", { name: "Reply: Ren" }));
  const message = screen.getByLabelText("Message");
  expect(document.activeElement).toBe(message);
  fireEvent.change(message, { target: { value: "A new reply." } });
  const form = message.closest("form");
  assert.ok(form);
  fireEvent.submit(form);
  expect(screen.getByRole("button", { name: c.pending }).hasAttribute("disabled")).toBe(true);
  fireEvent.submit(form);
  act(() => {
    vi.advanceTimersByTime(500);
  });
  expect(screen.getAllByText("A new reply.")).toHaveLength(1);
  assert.ok(message instanceof HTMLTextAreaElement);
  expect(message.value).toBe("");
  expect(screen.getByText(c.success)).toBeDefined();
  expect(screen.queryByText("mira@example.com")).toBeNull();
});

it("does not let a stale retry overwrite a subsequently selected empty state", () => {
  render(createElement(InteractionExamples));
  fireEvent.click(screen.getByText(content.interactions.summary));
  fireEvent.click(screen.getByRole("button", { name: "Show error state" }));
  fireEvent.click(screen.getByRole("button", { name: content.stateDemo.retry }));
  expect(screen.getByText(content.stateDemo.loading)).toBeDefined();
  fireEvent.click(screen.getByRole("button", { name: "Show empty state" }));
  act(() => {
    vi.advanceTimersByTime(500);
  });
  expect(screen.getByText(content.stateDemo.empty)).toBeDefined();
  fireEvent.click(screen.getByRole("button", { name: "Show error state" }));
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

it("asks before deleting a comment and gives focus and scrolling back afterwards", () => {
  const c = content.interactions;
  render(createElement(InteractionExamples));
  fireEvent.click(screen.getByText(c.summary));
  const thread = () => screen.getAllByRole("button", { name: new RegExp(`^${c.reply}: `) }).length;
  const before = thread();
  const trigger = screen.getByRole("button", { name: c.delete });
  trigger.focus();
  fireEvent.click(trigger);
  expect(document.body.style.overflow).toBe("hidden");
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: c.cancel }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.body.style.overflow).toBe("");
  act(() => {
    vi.advanceTimersToNextFrame();
  });
  expect(document.activeElement).toBe(trigger);
  expect(thread()).toBe(before);

  fireEvent.click(trigger);
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: c.confirm }));
  expect(thread()).toBe(before - 1);
  expect(screen.getByText(c.removed)).toBeDefined();
});

it("shows the address to copy by hand when the clipboard is blocked", async () => {
  const c = content.interactions;
  const writeText = vi
    .fn()
    .mockRejectedValueOnce(new Error("Denied"))
    .mockResolvedValueOnce(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  render(createElement(InteractionExamples));
  fireEvent.click(screen.getByText(c.summary));
  fireEvent.click(screen.getByRole("button", { name: c.share }));
  const sheet = within(screen.getByRole("dialog", { name: c.shareTitle }));
  const copy = () =>
    act(async () => fireEvent.click(sheet.getByRole("button", { name: c.copyLink })));
  await copy();
  expect(sheet.getByRole("status").textContent).toBe(c.copyError);
  expect(sheet.getByText(/#components$/)).toBeDefined();
  await copy();
  expect(sheet.getByRole("status").textContent).toBe(c.copied);
  expect(sheet.queryByText(/#components$/)).toBeNull();
  fireEvent.click(sheet.getByRole("button", { name: c.close }));
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("opens a specimen in full and closes it from the backdrop", () => {
  render(createElement(Specimens));
  const sample = content.samples[0]!;
  const last = sample.paragraphs.at(-1)!;
  expect(screen.queryByText(last)).toBeNull();
  fireEvent.click(
    screen.getByRole("button", { name: `${content.labels.preview}: ${sample.title}` }),
  );
  const dialog = screen.getByRole("dialog", { name: sample.title });
  expect(within(dialog).getByText(last)).toBeDefined();
  expect(document.body.style.overflow).toBe("hidden");
  fireEvent.click(within(dialog).getByText(last));
  expect(screen.queryByRole("dialog")).not.toBeNull();
  fireEvent.click(dialog);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.body.style.overflow).toBe("");
});
