import { useState } from "react";
import { flushSync } from "react-dom";
import { savePreference, themeKey } from "./storage";

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  /** The new theme spreads out from the pressed item. */
  function changeTheme(next: boolean, item: Element | null) {
    const root = document.documentElement;
    const update = () => {
      root.classList.add("theme-switching");
      root.classList.toggle("dark", next);
      flushSync(() => setDark(next));
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute(
          "content",
          getComputedStyle(root).getPropertyValue("--color-background").trim(),
        );
    };
    const settle = () => root.classList.remove("theme-switching");
    savePreference(themeKey, next ? "dark" : "light");
    if (
      item &&
      "startViewTransition" in document &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const { left, top, width, height } = item.getBoundingClientRect();
      root.style.setProperty("--reveal-x", `${left + width / 2}px`);
      root.style.setProperty("--reveal-y", `${top + height / 2}px`);
      void document.startViewTransition(update).finished.finally(settle);
    } else {
      update();
      requestAnimationFrame(settle);
    }
  }
  return { dark, changeTheme };
}
