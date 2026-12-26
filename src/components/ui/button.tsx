import type { ComponentProps } from "react";
import { Button as ButtonPrimitive } from "@ui-sdk/react/button";

export type ButtonProps = ComponentProps<typeof ButtonPrimitive> & {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
  size?: "sm" | "default" | "lg" | "icon" | "icon-sm";
};

export function Button({ variant = "default", size = "default", ...props }: ButtonProps) {
  return <ButtonPrimitive data-variant={variant} data-size={size} {...props} />;
}
