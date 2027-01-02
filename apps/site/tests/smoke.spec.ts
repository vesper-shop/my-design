import assert from "node:assert/strict";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import english from "../src/content/showcase.json" with { type: "json" };
import chinese from "../src/content/showcase.zh.json" with { type: "json" };
import components from "../src/content/components.json" with { type: "json" };
import chineseComponents from "../src/content/components.zh.json" with { type: "json" };
import { docs } from "@my-design/ui/docs";
import calendarDoc from "@ui/calendar/calendar.doc.ts";
import comboboxDoc from "@ui/combobox/combobox.doc.ts";
import datePickerDoc from "@ui/date-picker/date-picker.doc.ts";
import dialogDoc from "@ui/dialog/dialog.doc.ts";
import messageDoc from "@ui/message/message.doc.ts";
import dropdownMenu from "@ui/dropdown-menu/dropdown-menu.doc.ts";

const problems: string[] = [];

test.beforeEach(({ page }) => {
  problems.length = 0;
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(message.text());
  });
});

test.afterEach(() => expect(problems).toEqual([]));

async function expectAccessible(page: Page) {
  // A folder contains the names of its files, so axe misreads the name of the folder itself.
  const { violations } = await new AxeBuilder({ page }).exclude('[role="tree"]').analyze();
  expect(violations.map(({ id, nodes }) => [id, nodes.map(({ target }) => target)])).toEqual([]);
}

for (const [path, lang] of [
  ["/", "en"],
  ["/zh/", "zh-CN"],
  ["/guide/", "en"],
  ["/zh/guide/", "zh-CN"],
  ["/components/", "en"],
  ["/themes/", "en"],
  ["/zh/themes/", "zh-CN"],
  ["/stickers/", "en"],
  ["/zh/stickers/", "zh-CN"],
  ["/documents/essay/", "en"],
  ["/zh/documents/resume/", "zh-CN"],
] satisfies [string, string][]) {
  test(`${path} renders in ${lang}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
}

for (const { id, name } of docs) {
  test(`${id} on a phone: no sideways scroll, accessible`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`/zh/components/${id}/`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
    ).toBeLessThanOrEqual(0);
    await expectAccessible(page);
  });
}

for (const path of ["/", "/guide/", "/components/", "/themes/", "/stickers/"]) {
  test(`${path} accessible in light and dark`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectAccessible(page);
    await page.evaluate(() => document.documentElement.classList.add("dark"));
    await expectAccessible(page);
  });
}

test("the home page leads to the library and the guide, and only they have the sidebar", async ({
  page,
}) => {
  const sidebar = page.getByRole("complementary");
  const logo = page.getByRole("link", { name: english.site.name }).locator("img");
  for (const width of [1440, 900, 375]) {
    await page.setViewportSize({ width, height: 800 });
    for (const [label, address, title] of [
      [english.home.components, "/components/", components.labels.title],
      [english.home.guide, "/guide/", english.pages.guide.title],
    ]) {
      await page.goto("/");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(english.site.title);
      await expect(sidebar).toHaveCount(0);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
      ).toBeLessThanOrEqual(0);
      const position = await logo.boundingBox();
      await page.getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`${address}$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
      await expect(sidebar).toBeVisible();
      expect(await logo.boundingBox()).toEqual(position);
    }
  }
  await sidebar.getByRole("link", { name: english.site.name }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(english.site.title);
  await expect(sidebar).toHaveCount(0);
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
  await page.getByRole("button", { name: english.toolbar.dark }).click();
  await expect(page.locator("html")).toHaveClass("dark");
  await page.reload();
  await expect(page.locator("html")).toHaveClass("dark");
  await expect(page.getByRole("button", { name: english.toolbar.light })).toBeVisible();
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
  const dark = page.getByRole("button", { name: english.toolbar.dark });
  const center = await dark.evaluate((button) => {
    const { x, y, width, height } = button.getBoundingClientRect();
    return { x: x + width / 2, y: y + height / 2 };
  });
  await dark.click();
  await expect(page.locator("body")).toHaveAttribute("data-transitions", "1");
  const origin = await page.evaluate(() =>
    ["--reveal-x", "--reveal-y"].map((name) =>
      parseFloat(document.documentElement.style.getPropertyValue(name)),
    ),
  );
  expect(origin[0]).toBeCloseTo(center.x, 0);
  expect(origin[1]).toBeCloseTo(center.y, 0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: english.toolbar.light }).click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await expect(page.locator("body")).toHaveAttribute("data-transitions", "1");
});

test("switching language moves to the translated address", async ({ page }) => {
  await page.goto("/components/dialog/");
  await page.getByRole("button", { name: english.toolbar.switchLanguage }).click();
  await expect(page).toHaveURL(/\/zh\/components\/dialog\/$/);
  await expect(page.getByRole("button", { name: chinese.toolbar.switchLanguage })).toBeVisible();
  await expect(page.getByText(dialogDoc.description.zh)).toBeVisible();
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
  await expect(page.getByRole("article")).toHaveCount(docs.length);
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
  const c = dropdownMenu.demo.en;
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
  const c = dialogDoc.demo.en;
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
  await page.goto("/guide/");
  const [sample] = english.samples;
  assert.ok(sample);
  const [paragraph] = sample.paragraphs.slice(-1);
  assert.ok(paragraph);
  const trigger = page.getByRole("button", { name: sample.heading });
  const dialog = page.getByRole("dialog", { name: sample.heading });
  await trigger.click();
  await dialog.getByText(paragraph).click();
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
  await page.goto("/guide/");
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
  await page.goto("/guide/");
  await page.getByRole("button", { name: c.share }).click();
  const sheet = page.getByRole("dialog", { name: c.shareTitle });
  await sheet.getByRole("button", { name: c.copyLink }).click();
  await expect(sheet.getByText(c.copyError)).toBeVisible();
  await expect(sheet.getByText(/#patterns$/)).toBeVisible();
  await sheet.getByRole("button", { name: english.labels.close }).click();
  await expect(sheet).toBeHidden();
});

test("whole-site look in the menus of other pages", async ({ page }) => {
  await page.goto("/themes/");
  await page.getByRole("button", { name: english.themes.apply }).last().click();
  await page.getByRole("link", { name: "Components", exact: true }).click();
  await page.getByRole("link", { name: "Dropdown Menu" }).first().click();
  await page.getByRole("main").getByRole("button", { name: "Actions" }).click();
  await expect(page.getByRole("menu")).toHaveCSS("border-radius", "0px");
});

test("no visible scroll bars", async ({ page }) => {
  for (const path of ["/", "/guide/", "/components/scroll-area/", "/components/table/"]) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    const bars = await page.evaluate(() =>
      [...document.querySelectorAll("*")]
        .filter((node) => getComputedStyle(node).scrollbarWidth !== "none")
        .map((node) => node.tagName),
    );
    expect(bars).toEqual([]);
  }
});

test("component search in place", async ({ page }) => {
  await page.goto("/components/button/");
  const field = page.getByRole("search").getByRole("textbox");
  const links = page.getByRole("navigation", { name: "Components", exact: true }).getByRole("link");
  await expect(field).toBeVisible();
  await page.keyboard.press("/");
  await expect(field).toBeFocused();
  await field.fill("modal");
  await expect(links).toHaveText(["Dialog"]);
  await page.keyboard.press("Escape");
  await expect(links).toHaveCount(docs.length);
  await field.fill("tooltip");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tooltip");

  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/zh/components/");
  await field.fill("徽标");
  await expect(page.locator(".gallery-item h3")).toHaveText(["Badge"]);
  await page.locator(".gallery-item a").first().click();
  await expect(page).toHaveURL(/\/zh\/components\/badge\/$/);
  await field.fill("zzz");
  await expect(page.getByText(chineseComponents.labels.noResults)).toBeVisible();
});

test("combobox tags chosen, created and removed", async ({ page }) => {
  await page.goto("/components/combobox/");
  const text = comboboxDoc.demo.en;
  const field = page.getByRole("combobox", { name: text.tags });
  const remove = (tag: string) => page.getByRole("button", { name: `${text.remove} ${tag}` });
  await field.fill("des");
  await page.keyboard.press("Enter");
  await expect(remove("design")).toBeVisible();
  await field.fill("travel");
  await page.keyboard.press("Enter");
  await expect(remove("travel")).toBeVisible();
  await remove("design").click();
  await expect(remove("design")).toHaveCount(0);
  await expect(remove("travel")).toBeVisible();
});

test("conversation at the newest message until scrolled up", async ({ page }) => {
  await page.goto("/components/message/");
  const text = messageDoc.demo.en;
  const list = page.getByRole("log");
  const left = () =>
    list.evaluate((node) => node.scrollHeight - node.clientHeight - node.scrollTop);
  const field = page.getByRole("textbox", { name: text.placeholder });
  for (const index of [1, 2, 3, 4]) {
    await field.fill(`Message ${index}`);
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: text.send })).toBeEnabled();
  }
  await expect.poll(left).toBeLessThan(2);
  await list.hover();
  await page.mouse.wheel(0, -200);
  await expect.poll(left).toBeGreaterThan(100);
  await field.fill("Last");
  await page.keyboard.press("Enter");
  await expect(list.getByText("Last")).toBeAttached();
  expect(await left()).toBeGreaterThan(100);
});

test("spoken names in the language of the page", async ({ page }) => {
  await page.goto("/zh/components/calendar/");
  const text = calendarDoc.demo.zh;
  await expect(page.getByRole("button", { name: text.previous }).first()).toBeVisible();
  await expect(page.getByRole("button", { name: /month/i })).toHaveCount(0);
  await page.goto("/zh/components/date-picker/");
  await expect(
    page.getByRole("button", { name: datePickerDoc.demo.zh.open }).first(),
  ).toBeVisible();
});
