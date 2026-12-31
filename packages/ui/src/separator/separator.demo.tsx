import { Separator } from "./separator";
import { defineDemos } from "../doc";
import doc from "./separator.doc";

export default defineDemos(doc, {
  Horizontal(props) {
    return (
      <div class="stack">
        <p>{props.text.first}</p>
        <Separator />
        <p>{props.text.second}</p>
      </div>
    );
  },

  Vertical(props) {
    return (
      <div class="button-row">
        {props.text.words}
        <Separator orientation="vertical" />
        {props.text.minutes}
      </div>
    );
  },
});
