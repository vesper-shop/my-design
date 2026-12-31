import { Check, LockKeyhole } from "@lucide/solid";
import { Badge } from "./badge";
import { defineDemos } from "../doc";
import doc from "./badge.doc";

export default defineDemos(doc, {
  Variants(props) {
    return (
      <div class="button-row">
        <Badge variant="default">{props.text.new}</Badge>
        <Badge>{props.text.archived}</Badge>
        <Badge variant="outline">{props.text.draft}</Badge>
        <Badge variant="success">{props.text.published}</Badge>
        <Badge variant="warning">{props.text.pending}</Badge>
        <Badge variant="destructive">{props.text.failed}</Badge>
      </div>
    );
  },

  WithIcon(props) {
    return (
      <div class="button-row">
        <Badge variant="success">
          <Check aria-hidden="true" />
          {props.text.published}
        </Badge>
        <Badge variant="outline">
          <LockKeyhole aria-hidden="true" />
          {props.text.locked}
        </Badge>
      </div>
    );
  },
});
