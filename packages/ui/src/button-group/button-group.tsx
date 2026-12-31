import type { ComponentProps } from "@solidjs/web";
import "./button-group.css";

export function ButtonGroup(props: ComponentProps<"div">) {
  return <div data-slot="button-group" role="group" {...props} />;
}
