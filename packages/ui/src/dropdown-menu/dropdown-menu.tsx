import { omit } from "solid-js";
import {
  MenuCheckboxItem,
  MenuItemIndicator,
  MenuRadioItem,
  MenuSubTrigger,
  type MenuCheckboxItemState,
  type MenuCheckboxItemProps,
  type MenuRadioItemState,
  type MenuRadioItemProps,
  type MenuTriggerState,
  type MenuSubTriggerProps,
} from "@ui-sdk/solid/menu";
import { Check, ChevronRight } from "@lucide/solid";
import type { ContentProps } from "../part";
import "./dropdown-menu.css";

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
} from "@ui-sdk/solid/menu";

function CheckIndicator() {
  return (
    <MenuItemIndicator>
      <Check aria-hidden="true" />
    </MenuItemIndicator>
  );
}

export function DropdownMenuCheckboxItem(
  props: ContentProps<"div", MenuCheckboxItemState, MenuCheckboxItemProps>,
) {
  return (
    <MenuCheckboxItem {...omit(props, "children")}>
      {props.children}
      <CheckIndicator />
    </MenuCheckboxItem>
  );
}

export function DropdownMenuRadioItem(
  props: ContentProps<"div", MenuRadioItemState, MenuRadioItemProps>,
) {
  return (
    <MenuRadioItem {...omit(props, "children")}>
      {props.children}
      <CheckIndicator />
    </MenuRadioItem>
  );
}

export function DropdownMenuSubTrigger(
  props: ContentProps<"div", MenuTriggerState, MenuSubTriggerProps>,
) {
  return (
    <MenuSubTrigger {...omit(props, "children")}>
      {props.children}
      <ChevronRight aria-hidden="true" />
    </MenuSubTrigger>
  );
}
