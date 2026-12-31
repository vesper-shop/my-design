import { omit } from "solid-js";
import {
  TimelineConnector,
  TimelineItem as TimelineItemPrimitive,
  TimelineMarker,
  type TimelineItemState,
  type TimelineItemProps,
} from "@ui-sdk/solid/timeline";
import type { ContentProps } from "../part";
import "./timeline.css";

export { Timeline, TimelineDescription, TimelineTime, TimelineTitle } from "@ui-sdk/solid/timeline";

export function TimelineItem(props: ContentProps<"div", TimelineItemState, TimelineItemProps>) {
  return (
    <TimelineItemPrimitive {...omit(props, "children")}>
      <TimelineMarker />
      <TimelineConnector />
      <div data-slot="timeline-content">{props.children}</div>
    </TimelineItemPrimitive>
  );
}
