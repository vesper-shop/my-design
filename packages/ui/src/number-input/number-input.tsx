import { omit } from "solid-js";
import { Minus, Plus } from "@lucide/solid";
import {
  NumberInput as NumberInputPrimitive,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  type NumberInputState,
  type NumberInputOptions,
} from "@ui-sdk/solid/number-input";
import type { ElementProps } from "../part";
import "./number-input.css";

export function NumberInput(
  props: ElementProps<"div", NumberInputState, NumberInputOptions> & {
    decreaseLabel: string;
    increaseLabel: string;
  },
) {
  return (
    <NumberInputPrimitive {...omit(props, "decreaseLabel", "increaseLabel", "aria-label")}>
      <NumberInputGroup>
        <NumberInputDecrement aria-label={props.decreaseLabel}>
          <Minus aria-hidden="true" />
        </NumberInputDecrement>
        <NumberInputControl aria-label={props["aria-label"]} />
        <NumberInputIncrement aria-label={props.increaseLabel}>
          <Plus aria-hidden="true" />
        </NumberInputIncrement>
      </NumberInputGroup>
    </NumberInputPrimitive>
  );
}
