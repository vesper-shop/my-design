import type { ComponentProps } from "react";
import { Field as FieldPrimitive, FieldError as FieldErrorPrimitive } from "@ui-sdk/react/field";
import type { PartProps } from "./part";
import { StatusIcon } from "./status";

export {
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@ui-sdk/react/field";

export function Field({
  orientation = "vertical",
  ...props
}: ComponentProps<typeof FieldPrimitive> & { orientation?: "vertical" | "horizontal" }) {
  return <FieldPrimitive data-orientation={orientation} {...props} />;
}

export function FieldError({ children, ...props }: PartProps<typeof FieldErrorPrimitive>) {
  return (
    <FieldErrorPrimitive {...props}>
      <StatusIcon tone="error" />
      {children}
    </FieldErrorPrimitive>
  );
}
