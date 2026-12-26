import { DatePicker } from "../components/ui/date-picker";
import { useDemo, useLocale } from "../lib/i18n";

function Basic() {
  const c = useDemo("date-picker");
  return (
    <DatePicker
      locale={useLocale()}
      defaultValue="2026-09-12"
      label={c.label}
      triggerLabel={c.open}
      previousLabel={c.previous}
      nextLabel={c.next}
    />
  );
}

function Period() {
  const c = useDemo("date-picker");
  return (
    <DatePicker
      locale={useLocale()}
      defaultMonth="2026-09"
      min="2026-09-07"
      max="2026-09-18"
      label={c.label}
      triggerLabel={c.open}
      previousLabel={c.previous}
      nextLabel={c.next}
    />
  );
}

export default [Basic, Period];
