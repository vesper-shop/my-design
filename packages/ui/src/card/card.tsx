import type { ComponentProps } from "@solidjs/web";
import "./card.css";

export function Card(props: ComponentProps<"div">) {
  return <div data-slot="card" {...props} />;
}

export function CardHeader(props: ComponentProps<"div">) {
  return <div data-slot="card-header" {...props} />;
}

export function CardTitle(props: ComponentProps<"h3">) {
  return <h3 data-slot="card-title" {...props} />;
}

export function CardDescription(props: ComponentProps<"p">) {
  return <p data-slot="card-description" {...props} />;
}

export function CardAction(props: ComponentProps<"div">) {
  return <div data-slot="card-action" {...props} />;
}

export function CardContent(props: ComponentProps<"div">) {
  return <div data-slot="card-content" {...props} />;
}

export function CardFooter(props: ComponentProps<"div">) {
  return <div data-slot="card-footer" {...props} />;
}
