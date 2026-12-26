import type { ComponentProps } from "react";
import {
  Calendar as CalendarPrimitive,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from "@ui-sdk/react/calendar";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "./icon-button";

export type CalendarLabels = { previousLabel: string; nextLabel: string };

/** The month inside a Calendar or a DatePicker. */
export function CalendarMonth({ previousLabel, nextLabel }: CalendarLabels) {
  return (
    <>
      <div data-slot="calendar-header">
        <CalendarPrevious render={<IconButton icon={ChevronLeft} label={previousLabel} />} />
        <CalendarHeading />
        <CalendarNext render={<IconButton icon={ChevronRight} label={nextLabel} />} />
      </div>
      <CalendarGrid>
        <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
        <CalendarWeeks>
          {(cell) => <CalendarDay value={cell.date}>{Number(cell.date.slice(8))}</CalendarDay>}
        </CalendarWeeks>
      </CalendarGrid>
    </>
  );
}

export function Calendar({
  previousLabel,
  nextLabel,
  ...props
}: Omit<ComponentProps<typeof CalendarPrimitive>, "children"> & CalendarLabels) {
  return (
    <CalendarPrimitive weekStartsOn={1} weekdayFormat="narrow" {...props}>
      <CalendarMonth previousLabel={previousLabel} nextLabel={nextLabel} />
    </CalendarPrimitive>
  );
}
