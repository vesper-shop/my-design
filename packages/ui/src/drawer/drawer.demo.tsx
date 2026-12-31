import { Button } from "../button/button";
import { Field, FieldLabel } from "../field/field";
import { Switch } from "../switch/switch";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";
import { defineDemos } from "../doc";
import doc from "./drawer.doc";

export default defineDemos(doc, {
  Side(props) {
    return (
      <Drawer side="right">
        <DrawerTrigger render={(part) => <Button variant="outline" {...part} />}>
          {props.text.filters}
        </DrawerTrigger>
        <DrawerContent closeLabel={props.text.close}>
          <DrawerTitle>{props.text.filters}</DrawerTitle>
          <DrawerDescription>{props.text.description}</DrawerDescription>
          <Field orientation="horizontal">
            <FieldLabel>{props.text.photos}</FieldLabel>
            <Switch defaultChecked />
          </Field>
          <Field orientation="horizontal">
            <FieldLabel>{props.text.drafts}</FieldLabel>
            <Switch />
          </Field>
          <DrawerClose render={(part) => <Button {...part} />}>{props.text.apply}</DrawerClose>
        </DrawerContent>
      </Drawer>
    );
  },

  Bottom(props) {
    return (
      <Drawer>
        <DrawerTrigger render={(part) => <Button variant="outline" {...part} />}>
          {props.text.share}
        </DrawerTrigger>
        <DrawerContent closeLabel={props.text.close}>
          <DrawerTitle>{props.text.share}</DrawerTitle>
          <DrawerDescription>{props.text.shareText}</DrawerDescription>
          <DrawerClose render={(part) => <Button {...part} />}>{props.text.copy}</DrawerClose>
        </DrawerContent>
      </Drawer>
    );
  },
});
