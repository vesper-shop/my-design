import { expect, test } from "@playwright/test";
import english from "../src/content/showcase.json" with { type: "json" };
import chinese from "../src/content/showcase.zh.json" with { type: "json" };

const problems: string[] = [];

test.beforeEach(({ page }) => {
  problems.length = 0;
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(message.text());
  });
});

test.afterEach(() => expect(problems).toEqual([]));

for (const [path, lang] of [
  ["/", "en"],
  ["/zh/", "zh-CN"],
  ["/documents/essay/", "en"],
  ["/zh/documents/resume/", "zh-CN"],
] as const) {
  test(`${path} renders in ${lang}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
}

test("the theme choice survives a reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: english.labels.switchDark }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await expect(page.getByRole("button", { name: english.labels.switchLight })).toBeVisible();
});

test("switching language moves to the translated address", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: english.toolbar.switchLanguage }).click();
  await expect(page).toHaveURL(/\/zh\/$/);
  await expect(page.getByRole("button", { name: chinese.toolbar.switchLanguage })).toBeVisible();
});

test("a specimen opens as a modal and Escape closes it", async ({ page }) => {
  await page.goto("/");
  const sample = english.samples[0]!;
  await page.getByRole("button", { name: `${english.labels.preview}: ${sample.title}` }).click();
  await expect(page.getByRole("dialog", { name: sample.title })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});
