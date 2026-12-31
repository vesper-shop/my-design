import { ChevronDown, Copy, FolderInput, Pencil, Trash2 } from "@lucide/solid";
import { Button } from "../button/button";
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
} from "./dropdown-menu";
import { defineDemos } from "../doc";
import doc from "./dropdown-menu.doc";

function Trigger(props: { children: string }) {
  return (
    <DropdownMenuTrigger render={(part) => <Button variant="outline" {...part} />}>
      {props.children}
      <ChevronDown aria-hidden="true" />
    </DropdownMenuTrigger>
  );
}

export default defineDemos(doc, {
  Actions(props) {
    return (
      <DropdownMenu>
        <Trigger>{props.text.trigger}</Trigger>
        <DropdownMenuContent>
          <DropdownMenuItem value="rename" shortcut="F2">
            <Pencil aria-hidden="true" />
            {props.text.rename}
            <DropdownMenuShortcut />
          </DropdownMenuItem>
          <DropdownMenuItem value="duplicate">
            <Copy aria-hidden="true" />
            {props.text.duplicate}
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <FolderInput aria-hidden="true" />
              {props.text.move}
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem value="archive">{props.text.archive}</DropdownMenuItem>
              <DropdownMenuItem value="drafts">{props.text.drafts}</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem value="delete" destructive>
            <Trash2 aria-hidden="true" />
            {props.text.delete}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },

  Choices(props) {
    return (
      <DropdownMenu>
        <Trigger>{props.text.view}</Trigger>
        <DropdownMenuContent>
          <DropdownMenuCheckboxItem value="hidden" defaultChecked>
            {props.text.hidden}
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem value="extensions">
            {props.text.extensions}
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>{props.text.sort}</DropdownMenuLabel>
            <DropdownMenuRadioGroup defaultValue="name">
              <DropdownMenuRadioItem value="name">{props.text.name}</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="date">{props.text.date}</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
});
