import type { ComponentProps } from "react";

/** Wide tables scroll inside their container. Rows and cells are plain HTML. */
export function Table(props: ComponentProps<"table">) {
  return (
    <div data-slot="table-container">
      <table data-slot="table" {...props} />
    </div>
  );
}
