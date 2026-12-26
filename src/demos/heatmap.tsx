import { Heatmap } from "../components/ui/heatmap";
import { useDemo, useLocale } from "../lib/i18n";

const days = Array.from({ length: 26 * 7 }, (_, index) => ({
  date: new Date(Date.UTC(2026, 2, 16 + index)).toISOString().slice(0, 10),
  value: Math.max(0, Math.round(3 * Math.sin(index / 9) + ((index * 7) % 5) - 1)),
}));

function HalfYear() {
  return <Heatmap label={useDemo("heatmap").label} days={days} locale={useLocale()} />;
}

export default [HalfYear];
