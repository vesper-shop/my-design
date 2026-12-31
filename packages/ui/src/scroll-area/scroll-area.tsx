import { merge, omit } from "solid-js";
import {
  ScrollArea as ScrollAreaPrimitive,
  ScrollAreaContent,
  ScrollAreaViewport,
  type ScrollAreaState,
  type ScrollAreaOptions,
} from "@ui-sdk/solid/scroll-area";
import type { ContentProps } from "../part";
import "./scroll-area.css";

export type ScrollAreaProps = ContentProps<"div", ScrollAreaState, ScrollAreaOptions> & {
  label: string;
  role?: "region" | "log";
};

const region: Pick<ScrollAreaProps, "role"> = { role: "region" };

export function ScrollArea(props: ScrollAreaProps) {
  const part = merge(region, props);
  return (
    <ScrollAreaPrimitive {...omit(props, "children", "label", "role")}>
      <ScrollAreaViewport role={part.role} aria-label={props.label}>
        <ScrollAreaContent>{props.children}</ScrollAreaContent>
      </ScrollAreaViewport>
    </ScrollAreaPrimitive>
  );
}
