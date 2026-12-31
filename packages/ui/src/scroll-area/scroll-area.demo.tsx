import { For } from "solid-js";
import { ScrollArea } from "./scroll-area";
import { defineDemos } from "../doc";
import doc from "./scroll-area.doc";

export default defineDemos(doc, {
  List(props) {
    return (
      <ScrollArea label={props.text.label} style={{ height: "9rem" }}>
        <ul class="stack plain-list">
          <For each={props.text.items}>{(item) => <li>{item}</li>}</For>
        </ul>
      </ScrollArea>
    );
  },
});
