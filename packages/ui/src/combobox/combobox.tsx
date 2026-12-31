import { For, omit } from "solid-js";
import {
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips as ComboboxChipsPrimitive,
  ComboboxInput as ComboboxInputPrimitive,
  ComboboxItem as ComboboxItemPrimitive,
  ComboboxItemIndicator,
  ComboboxTrigger,
  ComboboxValue,
  type ComboboxItemState,
  type ComboboxItemProps,
  type ComboboxInputState,
} from "@ui-sdk/solid/combobox";
import { Check, ChevronDown, X } from "@lucide/solid";
import type { ContentProps, ElementProps } from "../part";
import "../tag/tag.css";
import "./combobox.css";

export {
  Combobox,
  ComboboxContent,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxList,
} from "@ui-sdk/solid/combobox";

type ComboboxInputProps = Omit<
  ElementProps<"input", ComboboxInputState>,
  "value" | "defaultValue" | "readonly"
>;

export function ComboboxInput(props: ComboboxInputProps & { triggerLabel: string }) {
  return (
    <div data-slot="combobox-field">
      <ComboboxInputPrimitive {...omit(props, "triggerLabel")} />
      <ComboboxTrigger aria-label={props.triggerLabel}>
        <ChevronDown aria-hidden="true" />
      </ComboboxTrigger>
    </div>
  );
}

/** The chosen values and the input, for a Combobox with multiple. */
export function ComboboxChips(
  props: ComboboxInputProps & {
    removeLabel: (label: string) => string;
  },
) {
  return (
    <ComboboxChipsPrimitive>
      <ComboboxValue>
        {(state) => (
          <For each={Array.isArray(state.value) ? state.value : []}>
            {(value, index) => (
              <ComboboxChip value={value}>
                {state.labels[index()]}
                <ComboboxChipRemove aria-label={props.removeLabel(state.labels[index()])}>
                  <X aria-hidden="true" />
                </ComboboxChipRemove>
              </ComboboxChip>
            )}
          </For>
        )}
      </ComboboxValue>
      <ComboboxInputPrimitive {...omit(props, "removeLabel")} />
    </ComboboxChipsPrimitive>
  );
}

export function ComboboxItem(props: ContentProps<"div", ComboboxItemState, ComboboxItemProps>) {
  return (
    <ComboboxItemPrimitive {...omit(props, "children")}>
      {props.children}
      <ComboboxItemIndicator>
        <Check aria-hidden="true" />
      </ComboboxItemIndicator>
    </ComboboxItemPrimitive>
  );
}
