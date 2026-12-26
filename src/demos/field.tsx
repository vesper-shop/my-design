import { Checkbox } from "../components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "../components/ui/field";
import { Input } from "../components/ui/input";
import { useDemo } from "../lib/i18n";

function HintAndError() {
  const c = useDemo("field");
  return (
    <FieldGroup>
      <Field>
        <FieldLabel>{c.collection}</FieldLabel>
        <Input />
        <FieldDescription>{c.hint}</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>{c.email}</FieldLabel>
        <Input type="email" defaultValue="mira@example" />
        <FieldError match>{c.invalid}</FieldError>
      </Field>
    </FieldGroup>
  );
}

function BesideCheckbox() {
  const c = useDemo("field");
  return (
    <Field orientation="horizontal">
      <Checkbox defaultChecked />
      <FieldLabel>{c.notify}</FieldLabel>
      <FieldDescription>{c.notifyHint}</FieldDescription>
    </Field>
  );
}

function Group() {
  const c = useDemo("field");
  return (
    <FieldSet>
      <FieldLegend>{c.address}</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel>{c.name}</FieldLabel>
          <Input />
        </Field>
        <Field>
          <FieldLabel>{c.url}</FieldLabel>
          <Input type="url" placeholder="https://" />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}

export default [HintAndError, BesideCheckbox, Group];
