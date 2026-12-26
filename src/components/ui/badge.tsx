import type { ComponentProps } from "react";

export function Badge({
  variant = "secondary",
  ...props
}: ComponentProps<"span"> & {
  variant?: "default" | "secondary" | "outline" | "success" | "warning" | "destructive";
}) {
  return <span data-slot="badge" data-variant={variant} {...props} />;
}
