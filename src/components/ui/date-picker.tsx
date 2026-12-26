import { useState, type ComponentProps } from "react";
import {
  DatePicker as DatePickerPrimitive,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
} from "@ui-sdk/react/date-picker";
import { CalendarDays } from "lucide-react";
import { CalendarMonth, type CalendarLabels } from "./calendar";
import { IconButton } from "./icon-button";

export function DatePicker({
  label,
  triggerLabel,
  previousLabel,
  nextLabel,
  ...props
}: Omit<ComponentProps<typeof DatePickerPrimitive>, "children"> &
  CalendarLabels & { label: string; triggerLabel: string }) {
  const [field, setField] = useState<HTMLDivElement | null>(null);
  return (
    <DatePickerPrimitive ref={setField} weekStartsOn={1} weekdayFormat="narrow" {...props}>
      <DatePickerInput aria-label={label} />
      <DatePickerTrigger
        render={<IconButton icon={CalendarDays} label={triggerLabel} size="icon-sm" />}
      />
      <DatePickerContent anchor={field} align="start" aria-label={label}>
        <CalendarMonth previousLabel={previousLabel} nextLabel={nextLabel} />
      </DatePickerContent>
    </DatePickerPrimitive>
  );
}
