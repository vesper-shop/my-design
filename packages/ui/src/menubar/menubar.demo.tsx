import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu";
import { Menubar } from "./menubar";
import { defineDemos } from "../doc";
import doc from "./menubar.doc";

export default defineDemos(doc, {
  Editor(props) {
    return (
      <Menubar aria-label={props.text.label}>
        <DropdownMenu>
          <DropdownMenuTrigger>{props.text.file}</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem value="new">{props.text.newNote}</DropdownMenuItem>
            <DropdownMenuItem value="open">{props.text.open}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger>{props.text.edit}</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem value="undo">{props.text.undo}</DropdownMenuItem>
            <DropdownMenuItem value="redo">{props.text.redo}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Menubar>
    );
  },
});
