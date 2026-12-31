import { DatePicker } from "./date-picker";
import { defineDemos } from "../doc";
import doc from "./date-picker.doc";

export default defineDemos(doc, {
  Basic(props) {
    return (
      <DatePicker
        locale={props.locale}
        defaultValue="2026-09-12"
        label={props.text.label}
        triggerLabel={props.text.open}
        previousLabel={props.text.previous}
        nextLabel={props.text.next}
      />
    );
  },

  Period(props) {
    return (
      <DatePicker
        locale={props.locale}
        defaultMonth="2026-09"
        min="2026-09-07"
        max="2026-09-18"
        label={props.text.label}
        triggerLabel={props.text.open}
        previousLabel={props.text.previous}
        nextLabel={props.text.next}
      />
    );
  },
});
