const weekStart = Date.UTC(2024, 0, 1);
const dayLength = 86_400_000;

/** Weeks run left to right, Monday first. Days are ISO dates in order. */
export function Heatmap({
  label,
  days,
  locale,
}: {
  label: string;
  days: { date: string; value: number }[];
  locale: string;
}) {
  const highest = Math.max(1, ...days.map((day) => day.value));
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
  const fullDate = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  return (
    <div data-slot="heatmap" role="img" aria-label={label}>
      {Array.from({ length: 7 }, (_, index) => (
        <span className="meta" key={index}>
          {index % 2 === 0 && weekday.format(weekStart + index * dayLength)}
        </span>
      ))}
      {days.map(({ date, value }) => (
        <span
          data-slot="heatmap-day"
          key={date}
          data-level={Math.ceil((value / highest) * 4)}
          style={{ gridRowStart: ((new Date(date).getUTCDay() + 6) % 7) + 1 }}
          title={`${fullDate.format(new Date(date))}: ${value}`}
        />
      ))}
    </div>
  );
}
