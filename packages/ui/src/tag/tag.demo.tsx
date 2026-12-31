import { createSignal, For, Show } from "solid-js";
import { Button } from "../button/button";
import { Tag } from "./tag";
import { defineDemos } from "../doc";
import doc from "./tag.doc";

export default defineDemos(doc, {
  Filters(props) {
    const [removed, setRemoved] = createSignal<string[]>([]);
    return (
      <div class="button-row">
        <For each={props.text.tags.filter((tag) => !removed().includes(tag))}>
          {(tag) => (
            <Tag
              removeLabel={`${props.text.remove} ${tag}`}
              onRemove={() => setRemoved([...removed(), tag])}
            >
              {tag}
            </Tag>
          )}
        </For>
        <Show when={removed().length > 0}>
          <Button variant="link" size="sm" onClick={() => setRemoved([])}>
            {props.text.restore}
          </Button>
        </Show>
      </div>
    );
  },
});
