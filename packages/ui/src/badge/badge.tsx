import { merge, omit } from "solid-js";
import type { ComponentProps } from "@solidjs/web";
import "./badge.css";

export function Badge(
  props: ComponentProps<"span"> & {
    variant?: "default" | "secondary" | "outline" | "success" | "warning" | "destructive";
  },
) {
  const part = merge({ variant: "secondary" }, props);
  return <span data-slot="badge" data-variant={part.variant} {...omit(part, "variant")} />;
}
