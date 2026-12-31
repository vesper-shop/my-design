import { dynamicComponent, merge, omit } from "solid-js";
import type { LucideIcon } from "@lucide/solid";
import { Button, type ButtonProps } from "../button/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip/tooltip";

const look: Pick<ButtonProps, "variant" | "size"> = { variant: "ghost", size: "icon" };

/** The tooltip is also the accessible name. */
export function IconButton(
  props: Omit<ButtonProps, "children" | "aria-label" | "class" | "style" | "render"> & {
    icon: LucideIcon;
    label: string;
  },
) {
  const Icon = dynamicComponent(() => props.icon);
  const button = merge(look, omit(props, "icon", "label"));
  return (
    <Tooltip type="label">
      <TooltipTrigger
        {...omit(button, "onClick", "type")}
        render={(part) => (
          <Button {...part} aria-label={props.label} type={props.type} onClick={props.onClick}>
            <Icon aria-hidden="true" />
          </Button>
        )}
      />
      <TooltipContent>{props.label}</TooltipContent>
    </Tooltip>
  );
}
