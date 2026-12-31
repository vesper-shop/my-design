import { For, omit, Show } from "solid-js";
import {
  Slider as SliderPrimitive,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
  type SliderState,
  type SliderOptions,
} from "@ui-sdk/solid/slider";
import type { ElementProps } from "../part";
import "./slider.css";

/** One label makes a single thumb, two make a range. */
export function Slider<Value extends number | number[]>(
  props: ElementProps<"div", SliderState, SliderOptions<Value>> & {
    label: string;
    thumbLabels?: string[];
  },
) {
  return (
    <SliderPrimitive<Value> aria-label={props.label} {...omit(props, "label", "thumbLabels")}>
      <span data-slot="slider-label">{props.label}</span>
      <SliderValue />
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <Show when={props.thumbLabels} fallback={<SliderThumb aria-label={props.label} />}>
            {(labels) => (
              <For each={labels()}>
                {(label, index) => <SliderThumb index={index()} aria-label={label} />}
              </For>
            )}
          </Show>
        </SliderTrack>
      </SliderControl>
    </SliderPrimitive>
  );
}
