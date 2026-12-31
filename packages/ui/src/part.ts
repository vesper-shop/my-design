import type { JSX } from "@solidjs/web";
import type { PartProps } from "@ui-sdk/solid/primitive";

/** The element of a part, its state and the options of its own. */
export type ElementProps<Tag extends keyof JSX.IntrinsicElements, State = {}, Options = {}> = Omit<
  PartProps<Tag, State>,
  keyof Options | "children" | "value" | "onChange" | "onSelect"
> &
  Options;

/** A part that adds content of its own around its children. */
export type ContentProps<
  Tag extends keyof JSX.IntrinsicElements,
  State = {},
  Options = {},
> = ElementProps<Tag, State, Options> & { children?: JSX.Element };
