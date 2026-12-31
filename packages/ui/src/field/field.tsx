import { merge, omit } from "solid-js";
import {
  Field as FieldPrimitive,
  FieldError as FieldErrorPrimitive,
  type FieldErrorState,
  type FieldErrorProps,
  type FieldOptions,
  type FieldState,
} from "@ui-sdk/solid/field";
import type { ContentProps } from "../part";
import { StatusIcon } from "../status/status";
import "./field.css";

export {
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@ui-sdk/solid/field";

export function Field(
  props: ContentProps<"div", FieldState, FieldOptions> & {
    orientation?: "vertical" | "horizontal";
  },
) {
  const part = merge({ orientation: "vertical" }, props);
  return <FieldPrimitive data-orientation={part.orientation} {...omit(part, "orientation")} />;
}

export function FieldError(props: ContentProps<"div", FieldErrorState, FieldErrorProps>) {
  return (
    <FieldErrorPrimitive {...omit(props, "children")}>
      <StatusIcon tone="error" />
      {props.children}
    </FieldErrorPrimitive>
  );
}
