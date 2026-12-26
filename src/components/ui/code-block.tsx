import { Fragment, useState } from "react";
import { Check, Copy } from "lucide-react";
import { IconButton } from "./icon-button";

export function CodeBlock({
  title,
  code,
  highlightLines = [],
  labels,
}: {
  title: string;
  code: string;
  highlightLines?: number[];
  labels: { copy: string; copied: string; copyFailed: string };
}) {
  const [status, setStatus] = useState<"copied" | "copyFailed" | null>(null);
  const lines = code.split("\n");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("copyFailed");
    }
  }
  return (
    <div data-slot="code-block">
      <div data-slot="code-block-header">
        <span>{title}</span>
        <IconButton
          icon={status === "copied" ? Check : Copy}
          label={labels.copy}
          size="icon-sm"
          onClick={copy}
        />
      </div>
      <pre tabIndex={0}>
        <code>
          {lines.map((line, index) => (
            <Fragment key={index}>
              <span
                data-slot="code-block-line"
                data-highlighted={highlightLines.includes(index + 1) || undefined}
              >
                {line || " "}
              </span>
              {index < lines.length - 1 && "\n"}
            </Fragment>
          ))}
        </code>
      </pre>
      <p data-slot="code-block-status" role="status">
        {status && labels[status]}
      </p>
    </div>
  );
}
