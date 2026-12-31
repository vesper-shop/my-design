import { For, Show } from "solid-js";
import {
  Timeline,
  TimelineDescription,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "./timeline";
import type { TimelineStatus } from "@ui-sdk/solid/timeline";
import { defineDemos } from "../doc";
import doc from "./timeline.doc";

const statuses: TimelineStatus[] = ["complete", "current", "upcoming"];

export default defineDemos(doc, {
  Process(props) {
    return (
      <Timeline aria-label={props.text.process}>
        <For each={props.text.steps}>
          {([title, time, description], index) => (
            <TimelineItem status={statuses[index()]}>
              <TimelineTitle>{title}</TimelineTitle>
              <Show when={time}>
                <TimelineTime datetime={time}>{time}</TimelineTime>
              </Show>
              <TimelineDescription>{description}</TimelineDescription>
            </TimelineItem>
          )}
        </For>
      </Timeline>
    );
  },

  History(props) {
    return (
      <Timeline aria-label={props.text.history}>
        <For each={props.text.events}>
          {([title, date]) => (
            <TimelineItem>
              <TimelineTitle>{title}</TimelineTitle>
              <TimelineTime>{date}</TimelineTime>
            </TimelineItem>
          )}
        </For>
      </Timeline>
    );
  },
});
