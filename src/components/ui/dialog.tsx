import type { ComponentProps } from "react";
import {
  DialogBackdrop,
  DialogClose,
  DialogContent as DialogContentPrimitive,
} from "@ui-sdk/react/dialog";
import { X } from "lucide-react";
import { IconButton } from "./icon-button";
import type { PartProps } from "./part";

export {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";

export function DialogContent({
  size = "default",
  closeLabel,
  children,
  ...props
}: PartProps<typeof DialogContentPrimitive> & {
  size?: "default" | "reading";
  closeLabel: string;
}) {
  return (
    <>
      <DialogBackdrop />
      <DialogContentPrimitive data-size={size} {...props}>
        {children}
        <DialogClose render={<IconButton icon={X} label={closeLabel} />} />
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
