import type { ComponentProps } from "react";
import {
  CommandGroup as CommandGroupPrimitive,
  CommandGroupLabel,
  CommandInput as CommandInputPrimitive,
} from "@ui-sdk/react/command";
import { Search } from "lucide-react";
import type { PartProps } from "./part";

export {
  Command,
  CommandEmpty,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@ui-sdk/react/command";

export function CommandInput(props: ComponentProps<typeof CommandInputPrimitive>) {
  return (
    <div data-slot="command-search">
      <Search aria-hidden="true" />
      <CommandInputPrimitive aria-label={props.placeholder} {...props} />
    </div>
  );
}

export function CommandGroup({
  heading,
  children,
  ...props
}: PartProps<typeof CommandGroupPrimitive> & { heading: string }) {
  return (
    <CommandGroupPrimitive {...props}>
      <CommandGroupLabel>{heading}</CommandGroupLabel>
      {children}
    </CommandGroupPrimitive>
  );
}
