import { omit } from "solid-js";
import {
  SegmentedControl as SegmentedControlPrimitive,
  SegmentedControlIndicator,
  type SegmentedControlOptions,
  type SegmentedControlState,
} from "@ui-sdk/solid/segmented-control";
import type { ContentProps } from "../part";
import "./segmented-control.css";

export { SegmentedControlItem } from "@ui-sdk/solid/segmented-control";

export function SegmentedControl<T extends string = string>(
  props: ContentProps<"div", SegmentedControlState, SegmentedControlOptions<T>>,
) {
  return (
    <SegmentedControlPrimitive {...omit(props, "children")}>
      <SegmentedControlIndicator />
      {props.children}
    </SegmentedControlPrimitive>
  );
}
