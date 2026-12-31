import { For } from "solid-js";

export function InlineCode(props: { text: string }) {
  return (
    <For each={props.text.split("`")} keyed={false}>
      {(part, index) => (index % 2 ? <code>{part()}</code> : <>{part()}</>)}
    </For>
  );
}

export function RuleList(props: { rules: { title: string; text: string }[]; columns: number }) {
  return (
    <dl class="card-grid rules" style={{ "--columns": props.columns }}>
      <For each={props.rules}>
        {(rule) => (
          <div>
            <dt>{rule.title}</dt>
            <dd class="muted">
              <InlineCode text={rule.text} />
            </dd>
          </div>
        )}
      </For>
    </dl>
  );
}
