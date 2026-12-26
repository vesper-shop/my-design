import {
  TimelineConnector,
  TimelineItem as TimelineItemPrimitive,
  TimelineMarker,
} from "@ui-sdk/react/timeline";
import type { PartProps } from "./part";

export { Timeline, TimelineDescription, TimelineTime, TimelineTitle } from "@ui-sdk/react/timeline";

export function TimelineItem({ children, ...props }: PartProps<typeof TimelineItemPrimitive>) {
  return (
    <TimelineItemPrimitive {...props}>
      <TimelineMarker />
      <TimelineConnector />
      <div data-slot="timeline-content">{children}</div>
    </TimelineItemPrimitive>
  );
}
