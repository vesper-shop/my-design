import {
  Checkbox as CheckboxPrimitive,
  CheckboxIndicator,
  type CheckboxState,
  type CheckboxOptions,
} from "@ui-sdk/solid/checkbox";
import { Check, Minus } from "@lucide/solid";
import type { ElementProps } from "../part";
import "./checkbox.css";

export function Checkbox(props: ElementProps<"button", CheckboxState, CheckboxOptions>) {
  return (
    <CheckboxPrimitive {...props}>
      <CheckboxIndicator>
        {(state) =>
          state.indeterminate ? <Minus aria-hidden="true" /> : <Check aria-hidden="true" />
        }
      </CheckboxIndicator>
    </CheckboxPrimitive>
  );
}
