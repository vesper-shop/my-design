import { createSignal, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import { Bookmark, BookmarkCheck, LockKeyhole } from "@lucide/solid";
import { Button } from "@my-design/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@my-design/ui/field";
import { Input } from "@my-design/ui/input";
import { Status } from "@my-design/ui/status";
import { Switch } from "@my-design/ui/switch";
import { content } from "../lib/i18n";
import { rejectBlank } from "../lib/validity";
import { Comments } from "./Comments";
import { ContentStates } from "./ContentStates";

const c = () => content().examples;

function Actions() {
  const [saved, setSaved] = createSignal(false);
  return (
    <div class="stack">
      <div class="button-row">
        <Button onClick={() => setSaved(!saved())} aria-pressed={saved() ? "true" : "false"}>
          <Show when={saved()} fallback={<Bookmark aria-hidden="true" />}>
            <BookmarkCheck aria-hidden="true" />
          </Show>
          {c().save}
        </Button>
        <Button variant="outline" onClick={() => setSaved(false)}>
          {c().reset}
        </Button>
        <Button variant="outline" disabled>
          <LockKeyhole aria-hidden="true" />
          {c().disabled}
        </Button>
      </div>
      <p class="small muted" role="status">
        {saved() ? c().savedMessage : c().idleMessage}
      </p>
    </div>
  );
}

function Fields() {
  const [name, setName] = createSignal("");
  const [created, setCreated] = createSignal("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setCreated(name().trim());
      }}
    >
      <Field name="collection">
        <FieldLabel>{c().inputLabel}</FieldLabel>
        <div class="input-row">
          <Input
            placeholder={c().placeholder}
            value={name()}
            onInput={rejectBlank}
            onValueChange={(value) => {
              setName(value);
              setCreated("");
            }}
            required
          />
          <Button variant="outline" type="submit">
            {c().submit}
          </Button>
        </div>
        <FieldDescription role="status">
          {created() ? `${c().created} ${created()}` : c().hint}
        </FieldDescription>
        <FieldError>{c().empty}</FieldError>
      </Field>
    </form>
  );
}

function Settings() {
  const [reading, setReading] = createSignal(false);
  return (
    <>
      <Field orientation="horizontal">
        <FieldLabel>{c().switchLabel}</FieldLabel>
        <Switch checked={reading()} onCheckedChange={setReading} />
      </Field>
      <p class="small muted reading-example" data-spacious={reading() ? "true" : undefined}>
        {c().readingSample}
      </p>
    </>
  );
}

function Results() {
  return (
    <div class="stack">
      <Status tone="success">{c().success}</Status>
      <Status tone="warning">{c().warning}</Status>
      <Status tone="error">{c().error}</Status>
    </div>
  );
}

function Pattern(props: {
  rule: { title: string; text: string; avoid: string };
  children: JSX.Element;
}) {
  return (
    <article class="rule-row">
      <div>
        <h3>{props.rule.title}</h3>
        <p>{props.rule.text}</p>
        <p class="muted">{props.rule.avoid}</p>
      </div>
      <div class="panel">{props.children}</div>
    </article>
  );
}

export function Patterns() {
  const patterns = () => content().patterns;
  return (
    <>
      <Pattern rule={patterns().actions}>
        <Actions />
      </Pattern>
      <Pattern rule={patterns().fields}>
        <Fields />
      </Pattern>
      <Pattern rule={patterns().settings}>
        <Settings />
      </Pattern>
      <Pattern rule={patterns().status}>
        <Results />
      </Pattern>
      <Pattern rule={patterns().loading}>
        <ContentStates />
      </Pattern>
      <Pattern rule={patterns().dialogs}>
        <Comments />
      </Pattern>
    </>
  );
}
