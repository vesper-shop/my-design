import { Calendar } from "../components/ui/calendar";
import { useDemo, useLocale } from "../lib/i18n";

function OneDay() {
  const c = useDemo("calendar");
  return (
    <Calendar
      locale={useLocale()}
      defaultValue="2026-09-12"
      previousLabel={c.previous}
      nextLabel={c.next}
    />
  );
}

function Range() {
  const c = useDemo("calendar");
  return (
    <Calendar
      mode="range"
      locale={useLocale()}
      defaultValue={["2026-09-08", "2026-09-12"]}
      previousLabel={c.previous}
      nextLabel={c.next}
    />
  );
}

export default [OneDay, Range];
