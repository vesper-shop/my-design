import {
  MenuCheckboxItem,
  MenuItemIndicator,
  MenuRadioItem,
  MenuSubTrigger,
} from "@ui-sdk/react/menu";
import { Check, ChevronRight } from "lucide-react";
import type { PartProps } from "./part";

export {
  Menu as DropdownMenu,
  MenuContent as DropdownMenuContent,
  MenuGroup as DropdownMenuGroup,
  MenuGroupLabel as DropdownMenuLabel,
  MenuItem as DropdownMenuItem,
  MenuRadioGroup as DropdownMenuRadioGroup,
  MenuSeparator as DropdownMenuSeparator,
  MenuShortcut as DropdownMenuShortcut,
  MenuSub as DropdownMenuSub,
  MenuSubContent as DropdownMenuSubContent,
  MenuTrigger as DropdownMenuTrigger,
} from "@ui-sdk/react/menu";

function CheckIndicator() {
  return (
    <MenuItemIndicator>
      <Check aria-hidden="true" />
    </MenuItemIndicator>
  );
}

export function DropdownMenuCheckboxItem({
  children,
  ...props
}: PartProps<typeof MenuCheckboxItem>) {
  return (
    <MenuCheckboxItem {...props}>
      {children}
      <CheckIndicator />
    </MenuCheckboxItem>
  );
}

export function DropdownMenuRadioItem({ children, ...props }: PartProps<typeof MenuRadioItem>) {
  return (
    <MenuRadioItem {...props}>
      {children}
      <CheckIndicator />
    </MenuRadioItem>
  );
}

export function DropdownMenuSubTrigger({ children, ...props }: PartProps<typeof MenuSubTrigger>) {
  return (
    <MenuSubTrigger {...props}>
      {children}
      <ChevronRight aria-hidden="true" />
    </MenuSubTrigger>
  );
}
