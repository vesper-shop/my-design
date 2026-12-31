import { Checkbox } from "../checkbox/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "./field";
import { Input } from "../input/input";
import { defineDemos } from "../doc";
import doc from "./field.doc";

export default defineDemos(doc, {
  HintAndError(props) {
    return (
      <FieldGroup>
        <Field>
          <FieldLabel>{props.text.collection}</FieldLabel>
          <Input />
          <FieldDescription>{props.text.hint}</FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel>{props.text.email}</FieldLabel>
          <Input type="email" defaultValue="mira@example" />
          <FieldError match>{props.text.invalid}</FieldError>
        </Field>
      </FieldGroup>
    );
  },

  BesideCheckbox(props) {
    return (
      <Field orientation="horizontal">
        <Checkbox defaultChecked />
        <FieldLabel>{props.text.notify}</FieldLabel>
        <FieldDescription>{props.text.notifyHint}</FieldDescription>
      </Field>
    );
  },

  Group(props) {
    return (
      <FieldSet>
        <FieldLegend>{props.text.address}</FieldLegend>
        <FieldGroup>
          <Field>
            <FieldLabel>{props.text.name}</FieldLabel>
            <Input />
          </Field>
          <Field>
            <FieldLabel>{props.text.url}</FieldLabel>
            <Input type="url" placeholder="https://" />
          </Field>
        </FieldGroup>
      </FieldSet>
    );
  },
});
