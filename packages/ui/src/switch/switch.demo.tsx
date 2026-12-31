import { Field, FieldDescription, FieldLabel } from "../field/field";
import { Switch } from "./switch";
import { defineDemos } from "../doc";
import doc from "./switch.doc";

export default defineDemos(doc, {
  SettingsRow(props) {
    return (
      <Field orientation="horizontal">
        <FieldLabel>{props.text.reading}</FieldLabel>
        <Switch defaultChecked />
        <FieldDescription>{props.text.readingHint}</FieldDescription>
      </Field>
    );
  },

  Disabled(props) {
    return (
      <Field orientation="horizontal" disabled>
        <FieldLabel>{props.text.sync}</FieldLabel>
        <Switch />
        <FieldDescription>{props.text.syncHint}</FieldDescription>
      </Field>
    );
  },
});
