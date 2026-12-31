import { LayoutGrid, List } from "@lucide/solid";
import { SegmentedControl, SegmentedControlItem } from "./segmented-control";
import { defineDemos } from "../doc";
import doc from "./segmented-control.doc";

export default defineDemos(doc, {
  Text(props) {
    return (
      <SegmentedControl aria-label={props.text.range} defaultValue="week">
        <SegmentedControlItem value="day">{props.text.day}</SegmentedControlItem>
        <SegmentedControlItem value="week">{props.text.week}</SegmentedControlItem>
        <SegmentedControlItem value="month">{props.text.month}</SegmentedControlItem>
      </SegmentedControl>
    );
  },

  Icons(props) {
    return (
      <SegmentedControl aria-label={props.text.view} defaultValue="list">
        <SegmentedControlItem value="list" aria-label={props.text.list}>
          <List aria-hidden="true" />
        </SegmentedControlItem>
        <SegmentedControlItem value="grid" aria-label={props.text.grid}>
          <LayoutGrid aria-hidden="true" />
        </SegmentedControlItem>
      </SegmentedControl>
    );
  },
});
