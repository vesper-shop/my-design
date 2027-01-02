import { For, Show } from "solid-js";
import { ArrowLeft, Printer } from "@lucide/solid";
import { Button } from "@my-design/ui/button";
import { documents, locale } from "../lib/i18n";
import { pagePath } from "../lib/metadata";

interface Document {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  metrics: { label: string; value: string }[];
  blocks: { kind: string; text: string; items: string[] }[];
}

export function DocumentLinks() {
  return (
    <div class="document-links small">
      <h3>{documents().labels.title}</h3>
      <ul class="plain-list">
        <For each={documents().documents}>
          {(document) => (
            <li>
              <a
                href={pagePath(locale(), `documents/${document.id}`)}
                target="_blank"
                rel="noreferrer"
              >
                {document.label}
              </a>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
}

function Block({ block }: { block: Document["blocks"][number] }) {
  switch (block.kind) {
    case "heading":
      return <h2>{block.text}</h2>;
    case "quote":
      return <blockquote>{block.text}</blockquote>;
    case "list":
      return (
        <ul>
          {block.items.map((item) => (
            <li>{item}</li>
          ))}
        </ul>
      );
    case "code":
      return (
        <pre>
          <code>{block.text}</code>
        </pre>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export function DocumentPage(props: { document: Document }) {
  const labels = () => documents().labels;
  return (
    <div class={`document-page document-page--${props.document.id}`}>
      <nav class="split-row document-toolbar" aria-label={labels().title}>
        <Button
          variant="ghost"
          render={(part) => <a {...part} href={`${pagePath(locale(), "guide")}#specimens`} />}
        >
          <ArrowLeft aria-hidden="true" />
          {labels().back}
        </Button>
        <Button variant="outline" onClick={() => window.print()}>
          <Printer aria-hidden="true" />
          {labels().print}
        </Button>
      </nav>
      <main class="panel document-paper">
        <header>
          <h1>{props.document.title}</h1>
          <p class="document-subtitle muted">{props.document.subtitle}</p>
          <p class="meta">{props.document.meta}</p>
        </header>
        <Show when={props.document.metrics.length > 0}>
          <dl class="document-metrics">
            <For each={props.document.metrics}>
              {(metric) => (
                <div>
                  <dt class="small muted">{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              )}
            </For>
          </dl>
        </Show>
        <div class="document-prose">
          <For each={props.document.blocks}>{(block) => <Block block={block} />}</For>
        </div>
        <footer class="document-footer meta">{labels().sample}</footer>
      </main>
    </div>
  );
}
