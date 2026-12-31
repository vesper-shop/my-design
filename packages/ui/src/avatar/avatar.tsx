import { merge, omit } from "solid-js";
import {
  Avatar as AvatarPrimitive,
  type AvatarOptions,
  type AvatarState,
} from "@ui-sdk/solid/avatar";
import type { ContentProps } from "../part";
import "./avatar.css";

export { AvatarFallback, AvatarImage } from "@ui-sdk/solid/avatar";

export function Avatar(
  props: ContentProps<"span", AvatarState, AvatarOptions> & { size?: "sm" | "default" | "lg" },
) {
  const part = merge({ size: "default" }, props);
  return <AvatarPrimitive data-size={part.size} {...omit(part, "size")} />;
}
