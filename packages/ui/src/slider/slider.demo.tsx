import { Slider } from "./slider";
import { defineDemos } from "../doc";
import doc from "./slider.doc";

export default defineDemos(doc, {
  Single(props) {
    return <Slider label={props.text.size} defaultValue={16} min={12} max={24} />;
  },

  Range(props) {
    return (
      <Slider
        label={props.text.hours}
        thumbLabels={[props.text.from, props.text.to]}
        defaultValue={[9, 18]}
        min={0}
        max={24}
      />
    );
  },
});
