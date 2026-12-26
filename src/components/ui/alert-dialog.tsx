import type { ComponentProps } from "react";
import {
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent as AlertDialogContentPrimitive,
} from "@ui-sdk/react/alert-dialog";
import { Button } from "./button";

export {
  AlertDialog,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog";
export { DialogFooter as AlertDialogFooter, DialogHeader as AlertDialogHeader } from "./dialog";

export function AlertDialogContent(props: ComponentProps<typeof AlertDialogContentPrimitive>) {
  return (
    <>
      <AlertDialogBackdrop />
      <AlertDialogContentPrimitive {...props} />
    </>
  );
}

export function AlertDialogCancel(props: ComponentProps<typeof AlertDialogClose>) {
  return <AlertDialogClose render={<Button variant="outline" />} {...props} />;
}

export function AlertDialogAction(props: ComponentProps<typeof AlertDialogClose>) {
  return <AlertDialogClose render={<Button variant="destructive" />} {...props} />;
}
