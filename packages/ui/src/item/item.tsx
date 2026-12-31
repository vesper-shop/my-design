import type { ComponentProps } from "@solidjs/web";
import "./item.css";

export function ItemGroup(props: ComponentProps<"ul">) {
  return <ul data-slot="item-group" {...props} />;
}

export function Item(props: ComponentProps<"li">) {
  return <li data-slot="item" {...props} />;
}

export function ItemContent(props: ComponentProps<"div">) {
  return <div data-slot="item-content" {...props} />;
}

export function ItemTitle(props: ComponentProps<"p">) {
  return <p data-slot="item-title" {...props} />;
}

export function ItemDescription(props: ComponentProps<"p">) {
  return <p data-slot="item-description" {...props} />;
}

export function ItemActions(props: ComponentProps<"div">) {
  return <div data-slot="item-actions" {...props} />;
}
