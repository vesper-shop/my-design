import { Copy, Plus, Share2, Undo2, X } from "@lucide/solid";
import { IconButton } from "./icon-button";
import { defineDemos } from "../doc";
import doc from "./icon-button.doc";

export default defineDemos(doc, {
  Variants(props) {
    return (
      <div class="button-row">
        <IconButton icon={Share2} label={props.text.share} />
        <IconButton icon={Copy} label={props.text.copy} variant="outline" />
        <IconButton icon={Plus} label={props.text.add} variant="default" />
      </div>
    );
  },

  SmallAndDisabled(props) {
    return (
      <div class="button-row">
        <IconButton icon={X} label={props.text.close} size="icon-sm" />
        <IconButton icon={Undo2} label={props.text.undo} disabled />
      </div>
    );
  },
});
