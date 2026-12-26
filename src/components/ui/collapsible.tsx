import { CollapsibleTrigger as CollapsibleTriggerPrimitive } from "@ui-sdk/react/collapsible";
import { ChevronRight } from "lucide-react";
import type { PartProps } from "./part";

export { Collapsible, CollapsiblePanel as CollapsibleContent } from "@ui-sdk/react/collapsible";

export function CollapsibleTrigger({
  children,
  ...props
}: PartProps<typeof CollapsibleTriggerPrimitive>) {
  return (
    <CollapsibleTriggerPrimitive {...props}>
      <ChevronRight aria-hidden="true" />
      {children}
    </CollapsibleTriggerPrimitive>
  );
}
