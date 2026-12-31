import { Show, merge, omit } from "solid-js";
import type { ComponentProps } from "@solidjs/web";
import {
  DialogBackdrop,
  DialogClose,
  DialogContent as DialogContentPrimitive,
  type DialogContentState,
  type DialogContentProps,
} from "@ui-sdk/solid/dialog";
import { X } from "@lucide/solid";
import { IconButton } from "../icon-button/icon-button";
import type { ContentProps } from "../part";
import "./dialog.css";

export {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/solid/dialog";

export function DialogContent(
  props: ContentProps<"div", DialogContentState, DialogContentProps> & {
    size?: "default" | "reading";
    /** Names the close button in the corner. Pass null when the dialog places its own DialogClose. */
    closeLabel: string | null;
  },
) {
  const part = merge({ size: "default" }, props);
  return (
    <>
      <DialogBackdrop />
      <DialogContentPrimitive
        data-size={part.size}
        {...omit(part, "size", "closeLabel", "children")}
      >
        {props.children}
        <Show when={props.closeLabel}>
          {(label) => (
            <DialogClose
              render={(close) => <IconButton icon={X} label={label()} data-corner="" {...close} />}
            />
          )}
        </Show>
      </DialogContentPrimitive>
    </>
  );
}

export function DialogHeader(props: ComponentProps<"div">) {
  return <div data-slot="dialog-header" {...props} />;
}

export function DialogFooter(props: ComponentProps<"div">) {
  return <div data-slot="dialog-footer" {...props} />;
}
