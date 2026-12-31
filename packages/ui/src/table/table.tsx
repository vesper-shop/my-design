import type { ComponentProps } from "@solidjs/web";
import "./table.css";

/** Wide tables scroll inside their container. Rows and cells are plain HTML. */
export function Table(props: ComponentProps<"table">) {
  return (
    <div data-slot="table-container" tabindex={0}>
      <table data-slot="table" {...props} />
    </div>
  );
}
