import { Kbd } from "./kbd";
import { defineDemos } from "../doc";
import doc from "./kbd.doc";

const shortcuts: { id: "search" | "save" | "close"; keys: string[] }[] = [
  { id: "search", keys: ["⌘", "K"] },
  { id: "save", keys: ["⌘", "S"] },
  { id: "close", keys: ["Esc"] },
];

export default defineDemos(doc, {
  Shortcuts(props) {
    return (
      <div class="stack">
        {shortcuts.map(({ id, keys }) => (
          <div class="split-row">
            {props.text[id]}
            <span class="button-row">
              {keys.map((key) => (
                <Kbd>{key}</Kbd>
              ))}
            </span>
          </div>
        ))}
      </div>
    );
  },
});
