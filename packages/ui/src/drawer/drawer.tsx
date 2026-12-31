import { omit } from "solid-js";
import {
  DrawerBackdrop,
  DrawerClose,
  DrawerContent as DrawerContentPrimitive,
  type DrawerContentState,
  type DrawerContentProps,
} from "@ui-sdk/solid/drawer";
import { X } from "@lucide/solid";
import { IconButton } from "../icon-button/icon-button";
import type { ContentProps } from "../part";
import "./drawer.css";

export {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@ui-sdk/solid/drawer";

export function DrawerContent(
  props: ContentProps<"div", DrawerContentState, DrawerContentProps> & { closeLabel: string },
) {
  return (
    <>
      <DrawerBackdrop />
      <DrawerContentPrimitive {...omit(props, "children", "closeLabel")}>
        {props.children}
        <DrawerClose
          render={(close) => (
            <IconButton icon={X} label={props.closeLabel} data-corner="" {...close} />
          )}
        />
      </DrawerContentPrimitive>
    </>
  );
}
