import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";
import { Button } from "../button/button";
import { toast } from "../toast/toast";
import { defineDemos } from "../doc";
import doc from "./alert-dialog.doc";

export default defineDemos(doc, {
  BeforeDeleting(props) {
    return (
      <AlertDialog>
        <AlertDialogTrigger render={(part) => <Button variant="destructive" {...part} />}>
          {props.text.trigger}
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{props.text.title}</AlertDialogTitle>
            <AlertDialogDescription>{props.text.text}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{props.text.keep}</AlertDialogCancel>
            <AlertDialogAction onClick={() => toast(props.text.deleted)}>
              {props.text.delete}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  },
});
