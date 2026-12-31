import { omit } from "solid-js";
import {
  NavigationMenu as NavigationMenuPrimitive,
  NavigationMenuList,
  NavigationMenuTrigger as NavigationMenuTriggerPrimitive,
  NavigationMenuViewport,
  type NavigationMenuState,
  type NavigationMenuOptions,
  type NavigationMenuTriggerState,
  type NavigationMenuTriggerProps,
} from "@ui-sdk/solid/navigation-menu";
import { ChevronDown } from "@lucide/solid";
import type { ContentProps } from "../part";
import "./navigation-menu.css";

export {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@ui-sdk/solid/navigation-menu";

export function NavigationMenu(
  props: ContentProps<"nav", NavigationMenuState, NavigationMenuOptions>,
) {
  return (
    <NavigationMenuPrimitive {...omit(props, "children")}>
      <NavigationMenuList>{props.children}</NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenuPrimitive>
  );
}

export function NavigationMenuTrigger(
  props: ContentProps<"button", NavigationMenuTriggerState, NavigationMenuTriggerProps>,
) {
  return (
    <NavigationMenuTriggerPrimitive {...omit(props, "children")}>
      {props.children}
      <ChevronDown aria-hidden="true" />
    </NavigationMenuTriggerPrimitive>
  );
}
