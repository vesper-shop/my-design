import { createSignal } from "solid-js";
import { FileDown, Palette, Play, Plus, Search, Type } from "@lucide/solid";
import { Button } from "../button/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "../dialog/dialog";
import { defineDemos } from "../doc";
import doc from "./command.doc";

type CommandText = Record<
  | "results"
  | "placeholder"
  | "empty"
  | "pages"
  | "color"
  | "typography"
  | "motion"
  | "actions"
  | "create"
  | "export",
  string
>;

function Commands(props: { text: CommandText; onAction?: () => void }) {
  return (
    <Command
      onAction={props.onAction}
      announcement={(change) =>
        change.type === "results" ? `${props.text.results} ${change.count}` : null
      }
    >
      <CommandInput placeholder={props.text.placeholder} />
      <CommandEmpty>{props.text.empty}</CommandEmpty>
      <CommandList>
        <CommandGroup heading={props.text.pages}>
          <CommandItem value="color">
            <Palette aria-hidden="true" />
            {props.text.color}
          </CommandItem>
          <CommandItem value="typography">
            <Type aria-hidden="true" />
            {props.text.typography}
          </CommandItem>
          <CommandItem value="motion">
            <Play aria-hidden="true" />
            {props.text.motion}
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading={props.text.actions}>
          <CommandItem value="create">
            <Plus aria-hidden="true" />
            {props.text.create}
          </CommandItem>
          <CommandItem value="export">
            <FileDown aria-hidden="true" />
            {props.text.export}
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

export default defineDemos(doc, {
  Inline(props) {
    return <Commands text={props.text} />;
  },

  InDialog(props) {
    const [open, setOpen] = createSignal(false);
    return (
      <Dialog open={open()} onOpenChange={setOpen}>
        <DialogTrigger render={(part) => <Button variant="outline" {...part} />}>
          <Search aria-hidden="true" />
          {props.text.open}
        </DialogTrigger>
        <DialogContent closeLabel={props.text.close}>
          <DialogTitle>{props.text.title}</DialogTitle>
          <Commands text={props.text} onAction={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    );
  },
});
