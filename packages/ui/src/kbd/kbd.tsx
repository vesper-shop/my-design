import type { ComponentProps } from "@solidjs/web";
import "./kbd.css";

export function Kbd(props: ComponentProps<"kbd">) {
  return <kbd data-slot="kbd" {...props} />;
}
