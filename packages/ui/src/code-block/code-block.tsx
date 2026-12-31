import { createSignal, For } from "solid-js";
import { Check, Copy } from "@lucide/solid";
import { IconButton } from "../icon-button/icon-button";
import "./code-block.css";

export function CodeBlock(props: {
  title: string;
  code: string;
  highlightLines?: number[];
  labels: { copy: string; copied: string; copyFailed: string };
}) {
  const [status, setStatus] = createSignal<"copied" | "copyFailed" | null>(null);
  const lines = () => props.code.split("\n");
  const message = () => {
    const current = status();
    return current && props.labels[current];
  };
  async function copy() {
    try {
      await navigator.clipboard.writeText(props.code);
      setStatus("copied");
    } catch {
      setStatus("copyFailed");
    }
  }
  return (
    <div data-slot="code-block">
      <div data-slot="code-block-header">
        <span>{props.title}</span>
        <IconButton
          icon={status() === "copied" ? Check : Copy}
          label={props.labels.copy}
          size="icon-sm"
          onClick={copy}
        />
      </div>
      <pre tabindex={0}>
        <code>
          <For each={lines()} keyed={false}>
            {(line, index) => (
              <>
                <span
                  data-slot="code-block-line"
                  data-highlighted={props.highlightLines?.includes(index + 1) ? "true" : undefined}
                >
                  {line() || " "}
                </span>
                {index < lines().length - 1 && "\n"}
              </>
            )}
          </For>
        </code>
      </pre>
      <p data-slot="code-block-status" role="status">
        {message()}
      </p>
    </div>
  );
}
