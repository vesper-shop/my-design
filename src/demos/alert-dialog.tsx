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
} from "../components/ui/alert-dialog";
import { Button } from "../components/ui/button";
import { toast } from "../components/ui/toast";
import { useDemo } from "../lib/i18n";

function BeforeDeleting() {
  const c = useDemo("alert-dialog");
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" />}>{c.trigger}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{c.title}</AlertDialogTitle>
          <AlertDialogDescription>{c.text}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{c.keep}</AlertDialogCancel>
          <AlertDialogAction onClick={() => toast(c.deleted)}>{c.delete}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default [BeforeDeleting];
