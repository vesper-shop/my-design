import { createSignal, omit } from "solid-js";
import {
  DatePicker as DatePickerPrimitive,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
  type DatePickerOptions,
  type DatePickerState,
} from "@ui-sdk/solid/date-picker";
import { CalendarDays } from "@lucide/solid";
import { CalendarMonth, type CalendarLabels } from "../calendar/calendar";
import { IconButton } from "../icon-button/icon-button";
import type { ElementProps } from "../part";
import "./date-picker.css";

export function DatePicker(
  props: Omit<ElementProps<"div", DatePickerState, DatePickerOptions>, "ref"> &
    CalendarLabels & { label: string; triggerLabel: string },
) {
  const [field, setField] = createSignal<HTMLDivElement | null>(null);
  return (
    <DatePickerPrimitive
      ref={setField}
      weekStartsOn={1}
      weekdayFormat="narrow"
      {...omit(props, "label", "triggerLabel", "previousLabel", "nextLabel")}
    >
      <DatePickerInput aria-label={props.label} />
      <DatePickerTrigger
        render={(part) => (
          <IconButton icon={CalendarDays} label={props.triggerLabel} size="icon-sm" {...part} />
        )}
      />
      <DatePickerContent anchor={field()} align="start" aria-label={props.label}>
        <CalendarMonth previousLabel={props.previousLabel} nextLabel={props.nextLabel} />
      </DatePickerContent>
    </DatePickerPrimitive>
  );
}
