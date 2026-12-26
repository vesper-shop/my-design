import type { ComponentProps } from "react";
import { StatusIcon, type Tone } from "./status";

export function Alert({
  tone = "info",
  children,
  ...props
}: ComponentProps<"div"> & { tone?: Tone }) {
  return (
    <div data-slot="alert" data-tone={tone} role={tone === "error" ? "alert" : "status"} {...props}>
      <StatusIcon tone={tone} />
      <div>{children}</div>
    </div>
  );
}

export function AlertTitle(props: ComponentProps<"p">) {
  return <p data-slot="alert-title" {...props} />;
}

export function AlertDescription(props: ComponentProps<"p">) {
  return <p data-slot="alert-description" {...props} />;
}
