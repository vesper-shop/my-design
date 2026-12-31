import { omit } from "solid-js";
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
  type CalendarState,
  type CalendarOptions,
} from "@ui-sdk/solid/calendar";
import { ChevronLeft, ChevronRight } from "@lucide/solid";
import { IconButton } from "../icon-button/icon-button";
import type { ElementProps } from "../part";
import "./calendar.css";

export type CalendarLabels = { previousLabel: string; nextLabel: string };

/** The month inside a Calendar or a DatePicker. */
export function CalendarMonth(props: CalendarLabels) {
  return (
    <>
      <div data-slot="calendar-header">
        <CalendarPrevious
          render={(part) => <IconButton icon={ChevronLeft} label={props.previousLabel} {...part} />}
        />
        <CalendarHeading />
        <CalendarNext
          render={(part) => <IconButton icon={ChevronRight} label={props.nextLabel} {...part} />}
        />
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

export function Calendar(
  props: ElementProps<"div", CalendarState, CalendarOptions> & CalendarLabels,
) {
  return (
    <CalendarPrimitive
      weekStartsOn={1}
      weekdayFormat="narrow"
      {...omit(props, "previousLabel", "nextLabel")}
    >
      <CalendarMonth previousLabel={props.previousLabel} nextLabel={props.nextLabel} />
    </CalendarPrimitive>
  );
}
