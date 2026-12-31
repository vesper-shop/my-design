import { merge, omit } from "solid-js";
import type { ComponentProps } from "@solidjs/web";
import { StatusIcon, type Tone } from "../status/status";
import "./alert.css";

const info: { tone: Tone } = { tone: "info" };

export function Alert(props: ComponentProps<"div"> & { tone?: Tone }) {
  const part = merge(info, props);
  return (
    <div
      data-slot="alert"
      data-tone={part.tone}
      role={part.tone === "error" ? "alert" : "status"}
      {...omit(part, "tone", "children")}
    >
      <StatusIcon tone={part.tone} />
      <div>{props.children}</div>
    </div>
  );
}

export function AlertTitle(props: ComponentProps<"p">) {
  return <p data-slot="alert-title" {...props} />;
}

export function AlertDescription(props: ComponentProps<"p">) {
  return <p data-slot="alert-description" {...props} />;
}
