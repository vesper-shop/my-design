import { ChevronDown, Redo2, Undo2 } from "@lucide/solid";
import { Button } from "../button/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu";
import { ButtonGroup } from "./button-group";
import { defineDemos } from "../doc";
import doc from "./button-group.doc";

export default defineDemos(doc, {
  Joined(props) {
    return (
      <ButtonGroup aria-label={props.text.label}>
        <Button variant="outline">
          <Undo2 aria-hidden="true" />
          {props.text.undo}
        </Button>
        <Button variant="outline">
          <Redo2 aria-hidden="true" />
          {props.text.redo}
        </Button>
      </ButtonGroup>
    );
  },

  WithMenu(props) {
    return (
      <DropdownMenu>
        <ButtonGroup aria-label={props.text.publish}>
          <Button>{props.text.publish}</Button>
          <DropdownMenuTrigger
            render={(part) => <Button size="icon" aria-label={props.text.more} {...part} />}
          >
            <ChevronDown aria-hidden="true" />
          </DropdownMenuTrigger>
        </ButtonGroup>
        <DropdownMenuContent align="end">
          <DropdownMenuItem value="schedule">{props.text.schedule}</DropdownMenuItem>
          <DropdownMenuItem value="draft">{props.text.draft}</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
});
