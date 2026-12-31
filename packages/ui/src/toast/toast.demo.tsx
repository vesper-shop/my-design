import { Button } from "../button/button";
import { toast } from "./toast";
import { defineDemos } from "../doc";
import doc from "./toast.doc";

export default defineDemos(doc, {
  Types(props) {
    return (
      <div class="button-row">
        <Button variant="outline" onClick={() => toast(props.text.plainText)}>
          {props.text.plain}
        </Button>
        <Button variant="outline" onClick={() => toast.success(props.text.successText)}>
          {props.text.success}
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.error(props.text.errorText, { description: props.text.errorDetail })}
        >
          {props.text.error}
        </Button>
      </div>
    );
  },

  WithUndo(props) {
    return (
      <Button
        variant="outline"
        onClick={() =>
          toast(props.text.archived, {
            action: { label: props.text.undo, onAction: () => toast.success(props.text.restored) },
          })
        }
      >
        {props.text.archive}
      </Button>
    );
  },
});
