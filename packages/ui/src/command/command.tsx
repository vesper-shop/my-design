import { omit } from "solid-js";
import {
  CommandGroup as CommandGroupPrimitive,
  CommandGroupLabel,
  CommandInput as CommandInputPrimitive,
  type CommandInputState,
} from "@ui-sdk/solid/command";
import { Search } from "@lucide/solid";
import type { ContentProps, ElementProps } from "../part";
import "./command.css";

export {
  Command,
  CommandEmpty,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@ui-sdk/solid/command";

export function CommandInput(props: ElementProps<"input", CommandInputState>) {
  return (
    <div data-slot="command-search">
      <Search aria-hidden="true" />
      <CommandInputPrimitive aria-label={props.placeholder} {...props} />
    </div>
  );
}

export function CommandGroup(props: ContentProps<"div"> & { heading: string }) {
  return (
    <CommandGroupPrimitive {...omit(props, "heading", "children")}>
      <CommandGroupLabel>{props.heading}</CommandGroupLabel>
      {props.children}
    </CommandGroupPrimitive>
  );
}
