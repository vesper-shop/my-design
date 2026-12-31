import { Textarea } from "./textarea";
import { defineDemos } from "../doc";
import doc from "./textarea.doc";

export default defineDemos(doc, {
  Fixed(props) {
    return <Textarea aria-label={props.text.label} rows={3} placeholder={props.text.placeholder} />;
  },

  Growing(props) {
    return (
      <Textarea aria-label={props.text.label} autoResize rows={2} defaultValue={props.text.text} />
    );
  },
});
