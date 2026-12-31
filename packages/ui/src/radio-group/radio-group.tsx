import { Radio, RadioIndicator, type RadioState, type RadioProps } from "@ui-sdk/solid/radio";
import type { ElementProps } from "../part";
import "./radio-group.css";

export { RadioGroup } from "@ui-sdk/solid/radio";

export function RadioGroupItem(props: ElementProps<"button", RadioState, RadioProps>) {
  return (
    <Radio {...props}>
      <RadioIndicator />
    </Radio>
  );
}
