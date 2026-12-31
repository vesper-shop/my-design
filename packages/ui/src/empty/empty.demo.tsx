import { NotebookPen } from "@lucide/solid";
import { Button } from "../button/button";
import { Empty, EmptyDescription, EmptyTitle } from "./empty";
import { defineDemos } from "../doc";
import doc from "./empty.doc";

export default defineDemos(doc, {
  FirstItem(props) {
    return (
      <Empty>
        <NotebookPen aria-hidden="true" />
        <EmptyTitle>{props.text.title}</EmptyTitle>
        <EmptyDescription>{props.text.description}</EmptyDescription>
        <Button variant="outline">{props.text.action}</Button>
      </Empty>
    );
  },
});
