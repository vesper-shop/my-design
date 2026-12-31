import { For } from "solid-js";
import { RadioGroup, RadioGroupItem } from "./radio-group";
import { defineDemos } from "../doc";
import doc from "./radio-group.doc";

export default defineDemos(doc, {
  Options(props) {
    return (
      <RadioGroup aria-label={props.text.label} defaultValue="friends">
        <For each={props.text.options} keyed={([id]) => id}>
          {(option) => (
            <label>
              <RadioGroupItem value={option()[0]} />
              {option()[1]}
            </label>
          )}
        </For>
      </RadioGroup>
    );
  },
});
