import { merge, omit } from "solid-js";
import {
  Button as ButtonPrimitive,
  type ButtonProps as ButtonPrimitiveProps,
} from "@ui-sdk/solid/button";
import "./button.css";

export type ButtonProps = ButtonPrimitiveProps & {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
  size?: "sm" | "default" | "lg" | "icon" | "icon-sm";
};

export function Button(props: ButtonProps) {
  const part = merge({ variant: "default", size: "default" }, props);
  return (
    <ButtonPrimitive
      data-variant={part.variant}
      data-size={part.size}
      {...omit(part, "variant", "size")}
    />
  );
}
