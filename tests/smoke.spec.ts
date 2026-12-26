import { expect, test } from "@playwright/test";
import english from "../src/content/showcase.json" with { type: "json" };
import chinese from "../src/content/showcase.zh.json" with { type: "json" };
import components from "../src/content/components.json" with { type: "json" };
import chineseComponents from "../src/content/components.zh.json" with { type: "json" };
import { library } from "../src/content/library.ts";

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
  ["/components/", "en"],
  ["/documents/essay/", "en"],
  ["/zh/documents/resume/", "zh-CN"],
] as const) {
  test(`${path} renders in ${lang}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
}

test("every component page renders without a sideways scroll on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const { id, name } of library) {
    await page.goto(`/zh/components/${id}/`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
      name,
    ).toBeLessThanOrEqual(0);
  }
});

test("the component list scrolls on its own and leaves the page still", async ({ page }) => {
  await page.goto("/components/");
  const list = page.getByRole("navigation", { name: english.navigation.areas.components });
  await list.hover();
  for (let turn = 0; turn < 2; turn++) {
    await page.mouse.wheel(0, 5000);
    await page.waitForTimeout(300);
  }
  await expect(list.getByRole("link", { name: "Tabs" })).toBeInViewport();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test("the theme starts light and a dark choice survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await page.getByRole("radio", { name: english.toolbar.dark }).click();
  await expect(page.locator("html")).toHaveClass("dark");
  await page.reload();
  await expect(page.locator("html")).toHaveClass("dark");
  await expect(page.getByRole("radio", { name: english.toolbar.dark })).toBeChecked();
});

test("the new theme spreads out from the pressed icon unless motion is reduced", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (update) => {
      document.body.dataset.transitions = `${Number(document.body.dataset.transitions ?? 0) + 1}`;
      return start(update);
    };
  });
  const dark = page.getByRole("radio", { name: english.toolbar.dark });
  await dark.click();
  await expect(page.locator("body")).toHaveAttribute("data-transitions", "1");
  const box = (await dark.boundingBox())!;
  const origin = await page.evaluate(() =>
    ["--reveal-x", "--reveal-y"].map((name) =>
      parseFloat(document.documentElement.style.getPropertyValue(name)),
    ),
  );
  expect(origin[0]).toBeCloseTo(box.x + box.width / 2, 0);
  expect(origin[1]).toBeCloseTo(box.y + box.height / 2, 0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("radio", { name: english.toolbar.light }).click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await expect(page.locator("body")).toHaveAttribute("data-transitions", "1");
});

test("switching language moves to the translated address", async ({ page }) => {
  await page.goto("/components/dialog/");
  await page.getByRole("button", { name: english.toolbar.switchLanguage }).click();
  await expect(page).toHaveURL(/\/zh\/components\/dialog\/$/);
  await expect(page.getByRole("button", { name: chinese.toolbar.switchLanguage })).toBeVisible();
  await expect(page.getByText(chineseComponents.components.dialog.description)).toBeVisible();
});

test("the component pages open without a reload and Back returns to the same place", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => {
    document.body.dataset.kept = "";
  });
  await page.getByRole("link", { name: english.navigation.areas.components, exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(components.labels.title);
  await expect(page.getByRole("article")).toHaveCount(library.length);
  const table = page.getByRole("article").getByRole("link", { name: "Table", exact: true });
  await table.scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await table.click();
  await expect(page).toHaveURL(/\/components\/table\/$/);
  await expect(page).toHaveTitle(`Table — ${english.site.name}`);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(components.labels.title);
  await expect(table).toBeInViewport();
  await expect(page.locator("body")).toHaveAttribute("data-kept", "");
});

test("a menu opens, moves and closes from the keyboard", async ({ page }) => {
  const c = components.components["dropdown-menu"].demo;
  await page.goto("/components/dropdown-menu/");
  const trigger = page.getByRole("button", { name: c.trigger });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menuitem", { name: c.rename })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("menuitem", { name: c.archive })).toBeFocused();
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("a dialog keeps focus inside and gives it back", async ({ page }) => {
  const c = components.components.dialog.demo;
  await page.goto("/components/dialog/");
  const trigger = page.getByRole("button", { name: c.rename });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: c.renameTitle });
  await expect(dialog).toBeVisible();
  for (let press = 0; press < 6; press++) {
    await page.keyboard.press("Tab");
    await expect(dialog.locator(":focus")).toHaveCount(1);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("a specimen opens in full and closes with Escape or a press outside", async ({ page }) => {
  await page.goto("/");
  const sample = english.samples[0]!;
  const trigger = page.getByRole("button", {
    name: `${english.labels.preview}: ${sample.heading}`,
  });
  const dialog = page.getByRole("dialog", { name: sample.heading });
  await trigger.click();
  await dialog.getByText(sample.paragraphs.at(-1)!).click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await trigger.click();
  await expect(dialog).toBeVisible();
  await page.mouse.click(4, 4);
  await expect(dialog).toBeHidden();
});

test("deleting a comment asks first", async ({ page }) => {
  const c = english.interactions;
  await page.goto("/");
  const replies = page.getByRole("button", { name: new RegExp(`^${c.reply}: `) });
  const trigger = page.getByRole("button", { name: c.delete });
  const dialog = page.getByRole("alertdialog", { name: c.deleteTitle });
  await trigger.click();
  await dialog.getByRole("button", { name: c.cancel }).click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(replies).toHaveCount(c.comments.length);
  await trigger.click();
  await dialog.getByRole("button", { name: c.confirm }).click();
  await expect(replies).toHaveCount(c.comments.length - 1);
  await expect(page.getByText(c.removed)).toBeVisible();
});

test("sharing shows the address to copy by hand when the clipboard is blocked", async ({
  page,
}) => {
  const c = english.interactions;
  await page.addInitScript(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("Denied"));
  });
  await page.goto("/");
  await page.getByRole("button", { name: c.share }).click();
  const sheet = page.getByRole("dialog", { name: c.shareTitle });
  await sheet.getByRole("button", { name: c.copyLink }).click();
  await expect(sheet.getByText(c.copyError)).toBeVisible();
  await expect(sheet.getByText(/#patterns$/)).toBeVisible();
  await sheet.getByRole("button", { name: english.labels.close }).click();
  await expect(sheet).toBeHidden();
});
