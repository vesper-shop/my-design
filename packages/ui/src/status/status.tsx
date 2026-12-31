import { dynamicComponent, omit } from "solid-js";
import type { ComponentProps } from "@solidjs/web";
import { CircleCheck, CircleX, Info, TriangleAlert } from "@lucide/solid";
import "./status.css";

export type Tone = "info" | "success" | "warning" | "error";

const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, error: CircleX };

export function StatusIcon(props: { tone: Tone }) {
  const Icon = dynamicComponent(() => icons[props.tone]);
  return <Icon data-tone={props.tone} aria-hidden="true" />;
}

export function Status(props: ComponentProps<"p"> & { tone: Tone }) {
  return (
    <p data-slot="status" {...omit(props, "tone", "children")}>
      <StatusIcon tone={props.tone} />
      {props.children}
    </p>
  );
}
