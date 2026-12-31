import { omit } from "solid-js";
import {
  CollapsibleTrigger as CollapsibleTriggerPrimitive,
  type CollapsibleTriggerState,
  type CollapsibleTriggerProps,
} from "@ui-sdk/solid/collapsible";
import { ChevronRight } from "@lucide/solid";
import type { ContentProps } from "../part";
import "./collapsible.css";

export { Collapsible, CollapsiblePanel as CollapsibleContent } from "@ui-sdk/solid/collapsible";

export function CollapsibleTrigger(
  props: ContentProps<"button", CollapsibleTriggerState, CollapsibleTriggerProps>,
) {
  return (
    <CollapsibleTriggerPrimitive {...omit(props, "children")}>
      <ChevronRight aria-hidden="true" />
      {props.children}
    </CollapsibleTriggerPrimitive>
  );
}
