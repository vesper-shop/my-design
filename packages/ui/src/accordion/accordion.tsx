import { omit } from "solid-js";
import {
  AccordionHeader,
  AccordionTrigger as AccordionTriggerPrimitive,
  type AccordionTriggerState,
  type AccordionTriggerProps,
} from "@ui-sdk/solid/accordion";
import { ChevronDown } from "@lucide/solid";
import type { ContentProps } from "../part";
import "./accordion.css";

export {
  Accordion,
  AccordionItem,
  AccordionPanel as AccordionContent,
} from "@ui-sdk/solid/accordion";

export function AccordionTrigger(
  props: ContentProps<"button", AccordionTriggerState, AccordionTriggerProps>,
) {
  return (
    <AccordionHeader>
      <AccordionTriggerPrimitive {...omit(props, "children")}>
        {props.children}
        <ChevronDown aria-hidden="true" />
      </AccordionTriggerPrimitive>
    </AccordionHeader>
  );
}
