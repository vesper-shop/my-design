/** Changes the theme in a circle that spreads from the pressed item. `update` sets the new classes. */
export function revealTheme(update: () => void, item: Element | null) {
  const root = document.documentElement;
  const change = () => {
    root.classList.add("theme-switching");
    update();
  };
  const settle = () => root.classList.remove("theme-switching");
  if (
    item &&
    "startViewTransition" in document &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const { left, top, width, height } = item.getBoundingClientRect();
    root.style.setProperty("--reveal-x", `${left + width / 2}px`);
    root.style.setProperty("--reveal-y", `${top + height / 2}px`);
    void document.startViewTransition(change).finished.finally(settle);
  } else {
    change();
    requestAnimationFrame(settle);
  }
}
