import { Field, FieldLabel } from "../field/field";
import { InputOTP } from "./input-otp";
import { defineDemos } from "../doc";
import doc from "./input-otp.doc";

export default defineDemos(doc, {
  Code(props) {
    return (
      <Field>
        <FieldLabel>{props.text.label}</FieldLabel>
        <InputOTP defaultValue="204" />
      </Field>
    );
  },
});
