import { createSignal, For } from "solid-js";
import { Checkbox } from "./checkbox";
import { Field, FieldLabel } from "../field/field";
import { defineDemos } from "../doc";
import doc from "./checkbox.doc";

export default defineDemos(doc, {
  Basic(props) {
    return (
      <div class="stack">
        <Field orientation="horizontal">
          <Checkbox defaultChecked />
          <FieldLabel>{props.text.drafts}</FieldLabel>
        </Field>
        <Field orientation="horizontal" disabled>
          <Checkbox />
          <FieldLabel>{props.text.locked}</FieldLabel>
        </Field>
      </div>
    );
  },

  SelectAll(props) {
    const [selected, setSelected] = createSignal([0]);
    const all = () => selected().length === props.text.folders.length;
    return (
      <div class="stack">
        <Field orientation="horizontal">
          <Checkbox
            checked={selected().length > 0 && !all() ? "indeterminate" : all()}
            onCheckedChange={() =>
              setSelected(all() ? [] : props.text.folders.map((_, index) => index))
            }
          />
          <FieldLabel>{props.text.all}</FieldLabel>
        </Field>
        <For each={props.text.folders} keyed={false}>
          {(folder, index) => (
            <Field orientation="horizontal" style={{ "margin-left": "28px" }}>
              <Checkbox
                checked={selected().includes(index)}
                onCheckedChange={(checked) =>
                  setSelected(
                    checked
                      ? [...selected(), index]
                      : selected().filter((other) => other !== index),
                  )
                }
              />
              <FieldLabel>{folder()}</FieldLabel>
            </Field>
          )}
        </For>
      </div>
    );
  },
});
