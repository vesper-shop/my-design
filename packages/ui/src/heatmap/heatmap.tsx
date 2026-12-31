import { For } from "solid-js";
import "./heatmap.css";

const weekStart = Date.UTC(2024, 0, 1);
const dayLength = 86_400_000;

/** Weeks run left to right, Monday first. Days are ISO dates in order. */
export function Heatmap(props: {
  label: string;
  days: { date: string; value: number }[];
  locale: string;
}) {
  const highest = () => Math.max(1, ...props.days.map((day) => day.value));
  const weekday = () =>
    new Intl.DateTimeFormat(props.locale, { weekday: "short", timeZone: "UTC" });
  const fullDate = () =>
    new Intl.DateTimeFormat(props.locale, { dateStyle: "medium", timeZone: "UTC" });
  return (
    <div data-slot="heatmap" role="img" aria-label={props.label} tabindex={0}>
      {Array.from({ length: 7 }, (_, index) => (
        <span class="meta">
          {index % 2 === 0 && weekday().format(weekStart + index * dayLength)}
        </span>
      ))}
      <For each={props.days}>
        {({ date, value }) => (
          <span
            data-slot="heatmap-day"
            data-level={Math.ceil((value / highest()) * 4)}
            style={{ "grid-row-start": ((new Date(date).getUTCDay() + 6) % 7) + 1 }}
            title={`${fullDate().format(new Date(date))}: ${value}`}
          />
        )}
      </For>
    </div>
  );
}
