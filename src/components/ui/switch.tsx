import type { ComponentProps } from "react";
import { Switch as SwitchPrimitive, SwitchThumb } from "@ui-sdk/react/switch";

export function Switch(props: Omit<ComponentProps<typeof SwitchPrimitive>, "children">) {
  return (
    <SwitchPrimitive {...props}>
      <SwitchThumb />
    </SwitchPrimitive>
  );
}
