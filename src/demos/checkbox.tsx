import { useState } from "react";
import { Checkbox } from "../components/ui/checkbox";
import { Field, FieldLabel } from "../components/ui/field";
import { useDemo } from "../lib/i18n";

function Basic() {
  const c = useDemo("checkbox");
  return (
    <div className="stack">
      <Field orientation="horizontal">
        <Checkbox defaultChecked />
        <FieldLabel>{c.drafts}</FieldLabel>
      </Field>
      <Field orientation="horizontal" disabled>
        <Checkbox />
        <FieldLabel>{c.locked}</FieldLabel>
      </Field>
    </div>
  );
}

function SelectAll() {
  const c = useDemo("checkbox");
  const [selected, setSelected] = useState([0]);
  const all = selected.length === c.folders.length;
  return (
    <div className="stack">
      <Field orientation="horizontal">
        <Checkbox
          checked={selected.length > 0 && !all ? "indeterminate" : all}
          onCheckedChange={() => setSelected(all ? [] : c.folders.map((_, index) => index))}
        />
        <FieldLabel>{c.all}</FieldLabel>
      </Field>
      {c.folders.map((folder, index) => (
        <Field orientation="horizontal" key={folder} style={{ marginLeft: 28 }}>
          <Checkbox
            checked={selected.includes(index)}
            onCheckedChange={(checked) =>
              setSelected(
                checked ? [...selected, index] : selected.filter((other) => other !== index),
              )
            }
          />
          <FieldLabel>{folder}</FieldLabel>
        </Field>
      ))}
    </div>
  );
}

export default [Basic, SelectAll];
