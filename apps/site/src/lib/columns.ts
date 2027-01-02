import { createEffect, createSignal } from "solid-js";

/** One column, and one more from each of these window widths. */
export function createColumnCount(widths: number[]) {
  const fitting = () => 1 + widths.filter((width) => innerWidth >= width).length;
  const [count, setCount] = createSignal(fitting());
  createEffect(
    () => null,
    () => {
      const update = () => setCount(fitting());
      window.addEventListener("resize", update);
      return () => window.removeEventListener("resize", update);
    },
  );
  return count;
}

/** Dealt out in turn, so a card that opens or closes never moves to another column. */
export function dealColumns<Item>(items: Item[], count: number) {
  return Array.from({ length: count }, (_, column) =>
    items.filter((_, index) => index % count === column),
  );
}
