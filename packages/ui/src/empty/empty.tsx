import type { ComponentProps } from "@solidjs/web";
import "./empty.css";

export function Empty(props: ComponentProps<"div">) {
  return <div data-slot="empty" {...props} />;
}

export function EmptyTitle(props: ComponentProps<"p">) {
  return <p data-slot="empty-title" {...props} />;
}

export function EmptyDescription(props: ComponentProps<"p">) {
  return <p data-slot="empty-description" {...props} />;
}
