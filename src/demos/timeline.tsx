import {
  Timeline,
  TimelineDescription,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "../components/ui/timeline";
import { useDemo } from "../lib/i18n";

const statuses = ["complete", "current", "upcoming"] as const;

function Process() {
  const c = useDemo("timeline");
  return (
    <Timeline aria-label={c.process}>
      {c.steps.map(([title, time, description], index) => (
        <TimelineItem key={title} status={statuses[index]}>
          <TimelineTitle>{title}</TimelineTitle>
          {time && <TimelineTime dateTime={time}>{time}</TimelineTime>}
          <TimelineDescription>{description}</TimelineDescription>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

function History() {
  const c = useDemo("timeline");
  return (
    <Timeline aria-label={c.history}>
      {c.events.map(([title, date]) => (
        <TimelineItem key={title}>
          <TimelineTitle>{title}</TimelineTitle>
          <TimelineTime>{date}</TimelineTime>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

export default [Process, History];
