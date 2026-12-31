import { File, FolderOpen, Link, Trash2 } from "@lucide/solid";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "./context-menu";
import { defineDemos } from "../doc";
import doc from "./context-menu.doc";

export default defineDemos(doc, {
  OnFile(props) {
    return (
      <ContextMenu>
        <ContextMenuTrigger class="panel split-row" tabindex={0}>
          <span class="button-row">
            <File aria-hidden="true" />
            notes.md
          </span>
          <span class="meta">{props.text.hint}</span>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem value="open">
            <FolderOpen aria-hidden="true" />
            {props.text.open}
          </ContextMenuItem>
          <ContextMenuItem value="copy">
            <Link aria-hidden="true" />
            {props.text.copy}
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem value="delete" destructive>
            <Trash2 aria-hidden="true" />
            {props.text.delete}
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    );
  },
});
