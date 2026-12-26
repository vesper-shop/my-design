import { LayoutGrid, List } from "lucide-react";
import { SegmentedControl, SegmentedControlItem } from "../components/ui/segmented-control";
import { useDemo } from "../lib/i18n";

function Text() {
  const c = useDemo("segmented-control");
  return (
    <SegmentedControl aria-label={c.range} defaultValue="week">
      <SegmentedControlItem value="day">{c.day}</SegmentedControlItem>
      <SegmentedControlItem value="week">{c.week}</SegmentedControlItem>
      <SegmentedControlItem value="month">{c.month}</SegmentedControlItem>
    </SegmentedControl>
  );
}

function Icons() {
  const c = useDemo("segmented-control");
  return (
    <SegmentedControl aria-label={c.view} defaultValue="list">
      <SegmentedControlItem value="list" aria-label={c.list}>
        <List aria-hidden="true" />
      </SegmentedControlItem>
      <SegmentedControlItem value="grid" aria-label={c.grid}>
        <LayoutGrid aria-hidden="true" />
      </SegmentedControlItem>
    </SegmentedControl>
  );
}

export default [Text, Icons];
