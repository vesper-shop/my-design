import { omit } from "solid-js";
import type { ComponentProps } from "@solidjs/web";
import { X } from "@lucide/solid";
import "./tag.css";

export function Tag(props: ComponentProps<"span"> & { removeLabel: string; onRemove: () => void }) {
  return (
    <span data-slot="tag" {...omit(props, "children", "removeLabel", "onRemove")}>
      {props.children}
      <button
        type="button"
        data-slot="tag-remove"
        aria-label={props.removeLabel}
        onClick={() => props.onRemove()}
      >
        <X aria-hidden="true" />
      </button>
    </span>
  );
}
