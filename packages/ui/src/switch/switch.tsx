import {
  Switch as SwitchPrimitive,
  SwitchThumb,
  type SwitchState,
  type SwitchOptions,
} from "@ui-sdk/solid/switch";
import type { ElementProps } from "../part";
import "./switch.css";

export function Switch(props: ElementProps<"button", SwitchState, SwitchOptions>) {
  return (
    <SwitchPrimitive {...props}>
      <SwitchThumb />
    </SwitchPrimitive>
  );
}
