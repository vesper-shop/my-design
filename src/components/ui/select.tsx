import {
  SelectItem as SelectItemPrimitive,
  SelectItemIndicator,
  SelectTrigger as SelectTriggerPrimitive,
} from "@ui-sdk/react/select";
import { Check, ChevronDown } from "lucide-react";
import type { PartProps } from "./part";

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel as SelectLabel,
  SelectSeparator,
  SelectValue,
} from "@ui-sdk/react/select";

export function SelectTrigger({ children, ...props }: PartProps<typeof SelectTriggerPrimitive>) {
  return (
    <SelectTriggerPrimitive {...props}>
      {children}
      <ChevronDown aria-hidden="true" />
    </SelectTriggerPrimitive>
  );
}

export function SelectItem({ children, ...props }: PartProps<typeof SelectItemPrimitive>) {
  return (
    <SelectItemPrimitive {...props}>
      {children}
      <SelectItemIndicator>
        <Check aria-hidden="true" />
      </SelectItemIndicator>
    </SelectItemPrimitive>
  );
}
