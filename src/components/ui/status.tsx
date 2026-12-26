import type { ComponentProps } from "react";
import { CircleCheck, CircleX, Info, TriangleAlert } from "lucide-react";

export type Tone = "info" | "success" | "warning" | "error";

const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, error: CircleX };

export function StatusIcon({ tone }: { tone: Tone }) {
  const Icon = icons[tone];
  return <Icon data-tone={tone} aria-hidden="true" />;
}

export function Status({ tone, children, ...props }: ComponentProps<"p"> & { tone: Tone }) {
  return (
    <p data-slot="status" {...props}>
      <StatusIcon tone={tone} />
      {children}
    </p>
  );
}
