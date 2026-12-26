import type { ComponentProps } from "react";
import { Avatar as AvatarPrimitive } from "@ui-sdk/react/avatar";

export { AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";

export function Avatar({
  size = "default",
  ...props
}: ComponentProps<typeof AvatarPrimitive> & { size?: "sm" | "default" | "lg" }) {
  return <AvatarPrimitive data-size={size} {...props} />;
}
