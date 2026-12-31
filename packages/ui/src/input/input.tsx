import { InputClear as InputClearPrimitive } from "@ui-sdk/solid/input";
import { X } from "@lucide/solid";
import { IconButton } from "../icon-button/icon-button";

export { Input, InputGroup } from "@ui-sdk/solid/input";

export function InputClear(props: { label: string }) {
  return (
    <InputClearPrimitive
      render={(part) => <IconButton icon={X} label={props.label} size="icon-sm" {...part} />}
    />
  );
}
