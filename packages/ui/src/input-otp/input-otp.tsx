import { merge } from "solid-js";
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSlot,
  type OTPInputOptions,
  type OTPInputState,
} from "@ui-sdk/solid/otp-input";
import type { ElementProps } from "../part";
import "./input-otp.css";

export function InputOTP(props: ElementProps<"div", OTPInputState, OTPInputOptions>) {
  const part = merge({ maxLength: 6 }, props);
  return (
    <OTPInput {...part}>
      <OTPInputGroup>
        {Array.from({ length: part.maxLength }, (_, index) => (
          <OTPInputSlot index={index} />
        ))}
      </OTPInputGroup>
    </OTPInput>
  );
}
