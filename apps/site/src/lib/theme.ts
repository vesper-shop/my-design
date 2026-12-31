import { createSignal, flush } from "solid-js";
import { revealTheme } from "@my-design/ui/theme";
import { savePreference, themeKey } from "./storage";

const [dark, setDark] = createSignal(document.documentElement.classList.contains("dark"));
export { dark };

type Look = "my-memos" | "inter-knot" | "ghostly-grove" | "furbobo-gossip" | "prts";
export const looks: Look[] = ["my-memos", "inter-knot", "ghostly-grove", "furbobo-gossip", "prts"];

const [look, setLook] = createSignal<Look | null>(null);
export { look };

function matchBrowserColor() {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute(
      "content",
      getComputedStyle(document.documentElement).getPropertyValue("--color-background").trim(),
    );
}

/** Lasts until the page is loaded again. */
export function changeLook(next: Look | null) {
  if (next) document.documentElement.dataset.theme = next;
  else delete document.documentElement.dataset.theme;
  setLook(next);
  matchBrowserColor();
}

export function changeTheme(next: boolean, item: Element | null) {
  savePreference(themeKey, next ? "dark" : "light");
  revealTheme(() => {
    document.documentElement.classList.toggle("dark", next);
    flush(() => setDark(next));
    matchBrowserColor();
  }, item);
}
