import type { ComponentProps, ElementType, ReactNode } from "react";

/** The props of a part that adds content of its own around its children. */
export type PartProps<Part extends ElementType> = Omit<ComponentProps<Part>, "children"> & {
  children?: ReactNode;
};
