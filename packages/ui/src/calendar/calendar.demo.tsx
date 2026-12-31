import { Calendar } from "./calendar";
import { defineDemos } from "../doc";
import doc from "./calendar.doc";

export default defineDemos(doc, {
  OneDay(props) {
    return (
      <Calendar
        locale={props.locale}
        defaultValue="2026-09-12"
        previousLabel={props.text.previous}
        nextLabel={props.text.next}
      />
    );
  },

  Range(props) {
    return (
      <Calendar
        mode="range"
        locale={props.locale}
        defaultValue={["2026-09-08", "2026-09-12"]}
        previousLabel={props.text.previous}
        nextLabel={props.text.next}
      />
    );
  },
});
