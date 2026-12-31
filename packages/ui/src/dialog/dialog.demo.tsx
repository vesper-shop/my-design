import { For } from "solid-js";
import { Button } from "../button/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { Field, FieldLabel } from "../field/field";
import { Input } from "../input/input";
import { defineDemos } from "../doc";
import doc from "./dialog.doc";

export default defineDemos(doc, {
  ShortForm(props) {
    return (
      <Dialog>
        <DialogTrigger render={(part) => <Button variant="outline" {...part} />}>
          {props.text.rename}
        </DialogTrigger>
        <DialogContent closeLabel={props.text.close}>
          <DialogHeader>
            <DialogTitle>{props.text.renameTitle}</DialogTitle>
            <DialogDescription>{props.text.renameHint}</DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel>{props.text.name}</FieldLabel>
            <Input defaultValue={props.text.value} />
          </Field>
          <DialogFooter>
            <DialogClose render={(part) => <Button variant="outline" {...part} />}>
              {props.text.cancel}
            </DialogClose>
            <DialogClose render={(part) => <Button {...part} />}>{props.text.save}</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  },

  Reading(props) {
    return (
      <Dialog>
        <DialogTrigger render={(part) => <Button variant="outline" {...part} />}>
          {props.text.read}
        </DialogTrigger>
        <DialogContent size="reading" closeLabel={props.text.close}>
          <DialogHeader>
            <DialogTitle>{props.text.readTitle}</DialogTitle>
          </DialogHeader>
          <For each={props.text.readText}>{(paragraph) => <p>{paragraph}</p>}</For>
        </DialogContent>
      </Dialog>
    );
  },

  Sheet(props) {
    return (
      <Dialog presentation="sheet">
        <DialogTrigger render={(part) => <Button variant="outline" {...part} />}>
          {props.text.sheet}
        </DialogTrigger>
        <DialogContent closeLabel={props.text.close}>
          <DialogHeader>
            <DialogTitle>{props.text.sheetTitle}</DialogTitle>
            <DialogDescription>{props.text.sheetText}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={(part) => <Button {...part} />}>{props.text.export}</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  },
});
