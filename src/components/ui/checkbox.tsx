import type { ComponentProps } from "react";
import { Checkbox as CheckboxPrimitive, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import { Check, Minus } from "lucide-react";

export function Checkbox(props: Omit<ComponentProps<typeof CheckboxPrimitive>, "children">) {
  return (
    <CheckboxPrimitive {...props}>
      <CheckboxIndicator>
        {({ indeterminate }) =>
          indeterminate ? <Minus aria-hidden="true" /> : <Check aria-hidden="true" />
        }
      </CheckboxIndicator>
    </CheckboxPrimitive>
  );
}
