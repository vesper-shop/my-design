import { createSignal } from "solid-js";
import { docs } from "@my-design/ui/docs";

export const [query, setQuery] = createSignal("");

/** The components whose name, or another name for them, contains what was typed. */
export const matches = () => {
  const text = query().trim().toLowerCase();
  return docs.filter(({ id, name, keywords }) =>
    [id, name, ...keywords].some((word) => word.toLowerCase().includes(text)),
  );
};
