import {
  SegmentedControl as SegmentedControlPrimitive,
  SegmentedControlIndicator,
} from "@ui-sdk/react/segmented-control";
import type { PartProps } from "./part";

export { SegmentedControlItem } from "@ui-sdk/react/segmented-control";

export function SegmentedControl({
  children,
  ...props
}: PartProps<typeof SegmentedControlPrimitive>) {
  return (
    <SegmentedControlPrimitive {...props}>
      <SegmentedControlIndicator />
      {children}
    </SegmentedControlPrimitive>
  );
}
