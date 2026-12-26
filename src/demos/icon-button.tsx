import { Copy, Plus, Share2, Undo2, X } from "lucide-react";
import { IconButton } from "../components/ui/icon-button";
import { useDemo } from "../lib/i18n";

function Variants() {
  const c = useDemo("icon-button");
  return (
    <div className="button-row">
      <IconButton icon={Share2} label={c.share} />
      <IconButton icon={Copy} label={c.copy} variant="outline" />
      <IconButton icon={Plus} label={c.add} variant="default" />
    </div>
  );
}

function SmallAndDisabled() {
  const c = useDemo("icon-button");
  return (
    <div className="button-row">
      <IconButton icon={X} label={c.close} size="icon-sm" />
      <IconButton icon={Undo2} label={c.undo} disabled />
    </div>
  );
}

export default [Variants, SmallAndDisabled];
