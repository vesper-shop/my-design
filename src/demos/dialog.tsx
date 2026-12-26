import { Button } from "../components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Field, FieldLabel } from "../components/ui/field";
import { Input } from "../components/ui/input";
import { useDemo } from "../lib/i18n";

function ShortForm() {
  const c = useDemo("dialog");
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>{c.rename}</DialogTrigger>
      <DialogContent closeLabel={c.close}>
        <DialogHeader>
          <DialogTitle>{c.renameTitle}</DialogTitle>
          <DialogDescription>{c.renameHint}</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel>{c.name}</FieldLabel>
          <Input defaultValue={c.value} />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>{c.cancel}</DialogClose>
          <DialogClose render={<Button />}>{c.save}</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Reading() {
  const c = useDemo("dialog");
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>{c.read}</DialogTrigger>
      <DialogContent size="reading" closeLabel={c.close}>
        <DialogHeader>
          <DialogTitle>{c.readTitle}</DialogTitle>
        </DialogHeader>
        {c.readText.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </DialogContent>
    </Dialog>
  );
}

function Sheet() {
  const c = useDemo("dialog");
  return (
    <Dialog presentation="sheet">
      <DialogTrigger render={<Button variant="outline" />}>{c.sheet}</DialogTrigger>
      <DialogContent closeLabel={c.close}>
        <DialogHeader>
          <DialogTitle>{c.sheetTitle}</DialogTitle>
          <DialogDescription>{c.sheetText}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button />}>{c.export}</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default [ShortForm, Reading, Sheet];
