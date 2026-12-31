import { Heatmap } from "./heatmap";
import { defineDemos } from "../doc";
import doc from "./heatmap.doc";

const days = Array.from({ length: 26 * 7 }, (_, index) => ({
  date: new Date(Date.UTC(2026, 2, 16 + index)).toISOString().slice(0, 10),
  value: Math.max(0, Math.round(3 * Math.sin(index / 9) + ((index * 7) % 5) - 1)),
}));

export default defineDemos(doc, {
  HalfYear(props) {
    return <Heatmap label={props.text.label} days={days} locale={props.locale} />;
  },
});
