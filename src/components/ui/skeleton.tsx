import type { ComponentProps } from "react";

export function Skeleton(props: ComponentProps<"span">) {
  return <span data-slot="skeleton" aria-hidden="true" {...props} />;
}
