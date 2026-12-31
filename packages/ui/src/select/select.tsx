import { omit } from "solid-js";
import {
  SelectItem as SelectItemPrimitive,
  SelectItemIndicator,
  SelectTrigger as SelectTriggerPrimitive,
  type SelectTriggerState,
  type SelectTriggerProps,
  type SelectItemState,
  type SelectItemProps,
} from "@ui-sdk/solid/select";
import { Check, ChevronDown } from "@lucide/solid";
import type { ContentProps } from "../part";
import "./select.css";

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel as SelectLabel,
  SelectSeparator,
  SelectValue,
} from "@ui-sdk/solid/select";

export function SelectTrigger(
  props: ContentProps<"button", SelectTriggerState, SelectTriggerProps>,
) {
  return (
    <SelectTriggerPrimitive {...omit(props, "children")}>
      {props.children}
      <ChevronDown aria-hidden="true" />
    </SelectTriggerPrimitive>
  );
}

export function SelectItem(props: ContentProps<"div", SelectItemState, SelectItemProps>) {
  return (
    <SelectItemPrimitive {...omit(props, "children")}>
      {props.children}
      <SelectItemIndicator>
        <Check aria-hidden="true" />
      </SelectItemIndicator>
    </SelectItemPrimitive>
  );
}
