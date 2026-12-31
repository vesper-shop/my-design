import { Field, FieldDescription, FieldLabel } from "../field/field";
import { NumberInput } from "./number-input";
import { defineDemos } from "../doc";
import doc from "./number-input.doc";

export default defineDemos(doc, {
  Bounds(props) {
    return (
      <Field>
        <FieldLabel>{props.text.copies}</FieldLabel>
        <NumberInput
          defaultValue={2}
          min={1}
          max={8}
          decreaseLabel={props.text.decrease}
          increaseLabel={props.text.increase}
        />
        <FieldDescription>{props.text.hint}</FieldDescription>
      </Field>
    );
  },

  Disabled(props) {
    return (
      <NumberInput
        aria-label={props.text.copies}
        defaultValue={1}
        disabled
        decreaseLabel={props.text.decrease}
        increaseLabel={props.text.increase}
      />
    );
  },
});
