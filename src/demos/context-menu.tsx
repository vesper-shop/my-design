import { File, FolderOpen, Link, Trash2 } from "lucide-react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "../components/ui/context-menu";
import { useDemo } from "../lib/i18n";

function OnFile() {
  const c = useDemo("context-menu");
  return (
    <ContextMenu>
      <ContextMenuTrigger className="panel split-row" tabIndex={0}>
        <span className="button-row">
          <File aria-hidden="true" />
          notes.md
        </span>
        <span className="meta">{c.hint}</span>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem value="open">
          <FolderOpen aria-hidden="true" />
          {c.open}
        </ContextMenuItem>
        <ContextMenuItem value="copy">
          <Link aria-hidden="true" />
          {c.copy}
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem value="delete" destructive>
          <Trash2 aria-hidden="true" />
          {c.delete}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export default [OnFile];
