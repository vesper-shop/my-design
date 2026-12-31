import { Link } from "@lucide/solid";
import { Button } from "../button/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./popover";
import { defineDemos } from "../doc";
import doc from "./popover.doc";

export default defineDemos(doc, {
  Basic(props) {
    return (
      <Popover>
        <PopoverTrigger render={(part) => <Button variant="outline" {...part} />}>
          {props.text.trigger}
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverHeader>
            <PopoverTitle>{props.text.title}</PopoverTitle>
            <PopoverDescription>{props.text.text}</PopoverDescription>
          </PopoverHeader>
          <PopoverClose render={(part) => <Button variant="outline" size="sm" {...part} />}>
            <Link aria-hidden="true" />
            {props.text.copy}
          </PopoverClose>
        </PopoverContent>
      </Popover>
    );
  },
});
