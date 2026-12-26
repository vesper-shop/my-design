import { useState, type ReactNode } from "react";
import { Bookmark, BookmarkCheck, LockKeyhole } from "lucide-react";
import { useContent } from "../lib/i18n";
import { rejectBlank } from "../lib/validity";
import { Comments } from "./Comments";
import { ContentStates } from "./ContentStates";
import { Button } from "./ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Status } from "./ui/status";
import { Switch } from "./ui/switch";

function Actions() {
  const c = useContent().examples;
  const [saved, setSaved] = useState(false);
  return (
    <div className="stack">
      <div className="button-row">
        <Button onClick={() => setSaved(!saved)} aria-pressed={saved}>
          {saved ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
          {c.save}
        </Button>
        <Button variant="outline" onClick={() => setSaved(false)}>
          {c.reset}
        </Button>
        <Button variant="outline" disabled>
          <LockKeyhole aria-hidden="true" />
          {c.disabled}
        </Button>
      </div>
      <p className="small muted" role="status">
        {saved ? c.savedMessage : c.idleMessage}
      </p>
    </div>
  );
}

function Fields() {
  const c = useContent().examples;
  const [name, setName] = useState("");
  const [created, setCreated] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setCreated(name.trim());
      }}
    >
      <Field name="collection">
        <FieldLabel>{c.inputLabel}</FieldLabel>
        <div className="input-row">
          <Input
            placeholder={c.placeholder}
            value={name}
            onInput={rejectBlank}
            onValueChange={(value) => {
              setName(value);
              setCreated("");
            }}
            required
          />
          <Button variant="outline" type="submit">
            {c.submit}
          </Button>
        </div>
        <FieldDescription role="status">
          {created ? `${c.created} ${created}` : c.hint}
        </FieldDescription>
        <FieldError>{c.empty}</FieldError>
      </Field>
    </form>
  );
}

function Settings() {
  const c = useContent().examples;
  const [reading, setReading] = useState(false);
  return (
    <>
      <Field orientation="horizontal">
        <FieldLabel>{c.switchLabel}</FieldLabel>
        <Switch checked={reading} onCheckedChange={setReading} />
      </Field>
      <p className="small muted reading-example" data-spacious={reading || undefined}>
        {c.readingSample}
      </p>
    </>
  );
}

function Results() {
  const c = useContent().examples;
  return (
    <div className="stack">
      <Status tone="success">{c.success}</Status>
      <Status tone="warning">{c.warning}</Status>
      <Status tone="error">{c.error}</Status>
    </div>
  );
}

function Pattern({
  rule,
  children,
}: {
  rule: { title: string; text: string; avoid: string };
  children: ReactNode;
}) {
  return (
    <article className="rule-row">
      <div>
        <h3>{rule.title}</h3>
        <p>{rule.text}</p>
        <p className="muted">{rule.avoid}</p>
      </div>
      <div className="panel">{children}</div>
    </article>
  );
}

export function Patterns() {
  const { patterns } = useContent();
  return (
    <>
      <Pattern rule={patterns.actions}>
        <Actions />
      </Pattern>
      <Pattern rule={patterns.fields}>
        <Fields />
      </Pattern>
      <Pattern rule={patterns.settings}>
        <Settings />
      </Pattern>
      <Pattern rule={patterns.status}>
        <Results />
      </Pattern>
      <Pattern rule={patterns.loading}>
        <ContentStates />
      </Pattern>
      <Pattern rule={patterns.dialogs}>
        <Comments />
      </Pattern>
    </>
  );
}
