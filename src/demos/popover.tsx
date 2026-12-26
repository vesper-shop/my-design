import { Link } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../components/ui/popover";
import { useDemo } from "../lib/i18n";

function Basic() {
  const c = useDemo("popover");
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>{c.trigger}</PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>{c.title}</PopoverTitle>
          <PopoverDescription>{c.text}</PopoverDescription>
        </PopoverHeader>
        <PopoverClose render={<Button variant="outline" size="sm" />}>
          <Link aria-hidden="true" />
          {c.copy}
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}

export default [Basic];
