import {
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent as AlertDialogContentPrimitive,
  type AlertDialogCloseProps,
  type AlertDialogCloseState,
} from "@ui-sdk/solid/alert-dialog";
import type { DialogContentProps, DialogContentState } from "@ui-sdk/solid/dialog";
import { Button } from "../button/button";
import type { ContentProps } from "../part";

export {
  AlertDialog,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/solid/alert-dialog";
export {
  DialogFooter as AlertDialogFooter,
  DialogHeader as AlertDialogHeader,
} from "../dialog/dialog";

export function AlertDialogContent(
  props: ContentProps<"div", DialogContentState, DialogContentProps>,
) {
  return (
    <>
      <AlertDialogBackdrop />
      <AlertDialogContentPrimitive {...props} />
    </>
  );
}

type CloseProps = Omit<
  ContentProps<"button", AlertDialogCloseState, AlertDialogCloseProps>,
  "render"
>;

export function AlertDialogCancel(props: CloseProps) {
  return <AlertDialogClose render={(part) => <Button variant="outline" {...part} />} {...props} />;
}

export function AlertDialogAction(props: CloseProps) {
  return (
    <AlertDialogClose render={(part) => <Button variant="destructive" {...part} />} {...props} />
  );
}
