import { useState } from "react";
import { FileDown, Palette, Play, Plus, Search, Type } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../components/ui/command";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { useDemo } from "../lib/i18n";

function Commands({ onAction }: { onAction?: () => void }) {
  const c = useDemo("command");
  return (
    <Command onAction={onAction}>
      <CommandInput placeholder={c.placeholder} />
      <CommandEmpty>{c.empty}</CommandEmpty>
      <CommandList>
        <CommandGroup heading={c.pages}>
          <CommandItem value="color">
            <Palette aria-hidden="true" />
            {c.color}
          </CommandItem>
          <CommandItem value="typography">
            <Type aria-hidden="true" />
            {c.typography}
          </CommandItem>
          <CommandItem value="motion">
            <Play aria-hidden="true" />
            {c.motion}
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading={c.actions}>
          <CommandItem value="create">
            <Plus aria-hidden="true" />
            {c.create}
          </CommandItem>
          <CommandItem value="export">
            <FileDown aria-hidden="true" />
            {c.export}
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

function Inline() {
  return <Commands />;
}

function InDialog() {
  const c = useDemo("command");
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>
        <Search aria-hidden="true" />
        {c.open}
      </DialogTrigger>
      <DialogContent closeLabel={c.close}>
        <DialogTitle>{c.title}</DialogTitle>
        <Commands onAction={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

export default [Inline, InDialog];
