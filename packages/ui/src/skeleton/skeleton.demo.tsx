import { Skeleton } from "./skeleton";
import { defineDemos } from "../doc";
import doc from "./skeleton.doc";

export default defineDemos(doc, {
  ListItem(props) {
    return (
      <div class="stack" role="status" aria-label={props.text.loading}>
        <Skeleton style={{ width: "40%" }} />
        <Skeleton />
        <Skeleton style={{ width: "75%" }} />
      </div>
    );
  },
});
