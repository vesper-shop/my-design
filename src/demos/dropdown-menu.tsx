import { ChevronDown, Copy, FolderInput, Pencil, Trash2 } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { useDemo } from "../lib/i18n";

function Trigger({ children }: { children: string }) {
  return (
    <DropdownMenuTrigger render={<Button variant="outline" />}>
      {children}
      <ChevronDown aria-hidden="true" />
    </DropdownMenuTrigger>
  );
}

function Actions() {
  const c = useDemo("dropdown-menu");
  return (
    <DropdownMenu>
      <Trigger>{c.trigger}</Trigger>
      <DropdownMenuContent>
        <DropdownMenuItem value="rename" shortcut="F2">
          <Pencil aria-hidden="true" />
          {c.rename}
          <DropdownMenuShortcut />
        </DropdownMenuItem>
        <DropdownMenuItem value="duplicate">
          <Copy aria-hidden="true" />
          {c.duplicate}
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <FolderInput aria-hidden="true" />
            {c.move}
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem value="archive">{c.archive}</DropdownMenuItem>
            <DropdownMenuItem value="drafts">{c.drafts}</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem value="delete" destructive>
          <Trash2 aria-hidden="true" />
          {c.delete}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Choices() {
  const c = useDemo("dropdown-menu");
  return (
    <DropdownMenu>
      <Trigger>{c.view}</Trigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem value="hidden" defaultChecked>
          {c.hidden}
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem value="extensions">{c.extensions}</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>{c.sort}</DropdownMenuLabel>
          <DropdownMenuRadioGroup defaultValue="name">
            <DropdownMenuRadioItem value="name">{c.name}</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date">{c.date}</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default [Actions, Choices];
