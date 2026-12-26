import { Field, FieldDescription, FieldLabel } from "../components/ui/field";
import { Switch } from "../components/ui/switch";
import { useDemo } from "../lib/i18n";

function SettingsRow() {
  const c = useDemo("switch");
  return (
    <Field orientation="horizontal">
      <FieldLabel>{c.reading}</FieldLabel>
      <Switch defaultChecked />
      <FieldDescription>{c.readingHint}</FieldDescription>
    </Field>
  );
}

function Disabled() {
  const c = useDemo("switch");
  return (
    <Field orientation="horizontal" disabled>
      <FieldLabel>{c.sync}</FieldLabel>
      <Switch />
      <FieldDescription>{c.syncHint}</FieldDescription>
    </Field>
  );
}

export default [SettingsRow, Disabled];
