import type { ComponentProps } from "@solidjs/web";
import { ChevronRight } from "@lucide/solid";
import "./breadcrumb.css";

export function Breadcrumb(props: ComponentProps<"nav">) {
  return <nav data-slot="breadcrumb" {...props} />;
}

export function BreadcrumbList(props: ComponentProps<"ol">) {
  return <ol data-slot="breadcrumb-list" {...props} />;
}

export function BreadcrumbItem(props: ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" {...props} />;
}

export function BreadcrumbLink(props: ComponentProps<"a">) {
  return <a data-slot="breadcrumb-link" {...props} />;
}

export function BreadcrumbPage(props: ComponentProps<"span">) {
  return <span data-slot="breadcrumb-page" aria-current="page" {...props} />;
}

export function BreadcrumbSeparator() {
  return (
    <li data-slot="breadcrumb-separator" role="presentation" aria-hidden="true">
      <ChevronRight />
    </li>
  );
}
