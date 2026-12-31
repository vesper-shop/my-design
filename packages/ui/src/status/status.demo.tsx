import { Status } from "./status";
import { defineDemos } from "../doc";
import doc from "./status.doc";

export default defineDemos(doc, {
  Tones(props) {
    return (
      <div class="stack">
        <Status tone="info">{props.text.info}</Status>
        <Status tone="success">{props.text.success}</Status>
        <Status tone="warning">{props.text.warning}</Status>
        <Status tone="error">{props.text.error}</Status>
      </div>
    );
  },
});
