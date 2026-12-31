import { Pagination } from "./pagination";
import { defineDemos } from "../doc";
import doc from "./pagination.doc";

export default defineDemos(doc, {
  Pages(props) {
    return (
      <Pagination
        aria-label={props.text.label}
        pageCount={12}
        defaultPage={4}
        previousLabel={props.text.previous}
        nextLabel={props.text.next}
      />
    );
  },
});
