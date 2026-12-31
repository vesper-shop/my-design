import { createSignal, For } from "solid-js";
import { Plus } from "@lucide/solid";
import {
  Combobox,
  ComboboxChips,
  ComboboxContent,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "./combobox";
import { defineDemos } from "../doc";
import doc from "./combobox.doc";

export default defineDemos(doc, {
  Single(props) {
    return (
      <Combobox
        autoHighlight
        announcement={(change) =>
          change.type === "results"
            ? `${props.text.results} ${change.count}`
            : `${props.text.removed} ${change.label}`
        }
      >
        <ComboboxInput
          aria-label={props.text.city}
          placeholder={props.text.placeholder}
          triggerLabel={props.text.open}
        />
        <ComboboxContent>
          <ComboboxEmpty>{props.text.empty}</ComboboxEmpty>
          <ComboboxList>
            <For each={props.text.cities} keyed={([id]) => id}>
              {(city) => <ComboboxItem value={city()[0]}>{city()[1]}</ComboboxItem>}
            </For>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  },

  Chips(props) {
    const [added, setAdded] = createSignal<string[]>([]);
    const [value, setValue] = createSignal<string[]>([]);
    return (
      <Combobox
        multiple
        autoHighlight
        announcement={(change) =>
          change.type === "results"
            ? `${props.text.results} ${change.count}`
            : `${props.text.removed} ${change.label}`
        }
        value={value()}
        onValueChange={setValue}
      >
        <ComboboxChips
          aria-label={props.text.tags}
          placeholder={props.text.add}
          removeLabel={(label) => `${props.text.remove} ${label}`}
        />
        <ComboboxContent>
          <ComboboxList>
            <For each={[...props.text.initial, ...added()]}>
              {(tag) => <ComboboxItem value={tag}>{tag}</ComboboxItem>}
            </For>
            <ComboboxCreate
              onCreate={(query) => {
                setAdded([...added(), query]);
                setValue([...value(), query]);
              }}
            >
              {(state) => (
                <>
                  <Plus aria-hidden="true" />
                  {props.text.create} “{state.query}”
                </>
              )}
            </ComboboxCreate>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  },
});
