import type { ComponentProps } from "@solidjs/web";
import "./skeleton.css";

export function Skeleton(props: ComponentProps<"span">) {
  return <span data-slot="skeleton" aria-hidden="true" {...props} />;
}
