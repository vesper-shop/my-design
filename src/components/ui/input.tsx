import { InputClear as InputClearPrimitive } from "@ui-sdk/react/input";
import { X } from "lucide-react";
import { IconButton } from "./icon-button";

export { Input, InputGroup } from "@ui-sdk/react/input";

export function InputClear({ label }: { label: string }) {
  return <InputClearPrimitive render={<IconButton icon={X} label={label} size="icon-sm" />} />;
}
