import { createSignal, For } from "solid-js";
import { SegmentedControl, SegmentedControlItem } from "@my-design/ui/segmented-control";
import { Table } from "@my-design/ui/table";
import { content } from "../lib/i18n";

export function TypographyStudy(props: { values: Record<string, string> }) {
  const [view, setView] = createSignal("both");
  const c = () => content().comparison;
  return (
    <>
      <h3 class="subheading">{content().typeScale.title}</h3>
      <Table class="type-scale">
        <thead>
          <tr>
            <For each={content().typeScale.columns}>{(column) => <th>{column}</th>}</For>
          </tr>
        </thead>
        <tbody>
          <For each={content().typeScale.rows}>
            {(row) => (
              <tr>
                <td
                  style={{
                    "font-family": `var(${row.font})`,
                    "font-size": `var(${row.size})`,
                    "line-height": `var(${row.line})`,
                    "font-weight": `var(${row.weight})`,
                  }}
                >
                  {row.label}
                </td>
                <td>
                  <code>{props.values[row.size]}</code>
                </td>
                <td>
                  <code>{props.values[row.line]}</code>
                </td>
              </tr>
            )}
          </For>
        </tbody>
      </Table>
      <div class="study-heading">
        <div>
          <h3>{c().title}</h3>
          <p class="small muted">{c().description}</p>
        </div>
        <SegmentedControl
          aria-label={c().title}
          value={view()}
          onValueChange={(next) => next && setView(next)}
        >
          <SegmentedControlItem value="both">{c().both}</SegmentedControlItem>
          <SegmentedControlItem value="reading">{c().reading}</SegmentedControlItem>
          <SegmentedControlItem value="everyday">{c().everyday}</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div class="card-grid comparison-grid" data-view={view()}>
        <For each={c().variants}>
          {(variant) => (
            <article
              class={`panel comparison-panel--${variant.id}`}
              hidden={view() !== "both" && view() !== variant.id}
            >
              <p class="meta">{variant.description}</p>
              <div class="comparison-content measure">
                <h4>{c().heading}</h4>
                <For each={c().paragraphs}>{(paragraph) => <p>{paragraph}</p>}</For>
                <blockquote>{c().quote}</blockquote>
                <p class="meta">{c().meta}</p>
              </div>
            </article>
          )}
        </For>
      </div>
    </>
  );
}
