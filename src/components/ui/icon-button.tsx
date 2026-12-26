import type { LucideIcon } from "lucide-react";
import { Button, type ButtonProps } from "./button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

/** The tooltip is also the accessible name. It wins over a name passed down by an outer part. */
export function IconButton({
  icon: Icon,
  label,
  variant = "ghost",
  size = "icon",
  ...props
}: Omit<ButtonProps, "children" | "aria-label"> & { icon: LucideIcon; label: string }) {
  return (
    <Tooltip type="label">
      <TooltipTrigger
        render={
          <Button variant={variant} size={size} {...props}>
            <Icon aria-hidden="true" />
          </Button>
        }
      />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
