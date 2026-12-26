import { Search } from "lucide-react";
import { Button } from "../components/ui/button";
import { Tooltip, TooltipContent, TooltipShortcut, TooltipTrigger } from "../components/ui/tooltip";
import { useDemo } from "../lib/i18n";

function Hint() {
  const c = useDemo("tooltip");
  return (
    <div className="button-row">
      <Tooltip>
        <TooltipTrigger render={<Button />}>{c.publish}</TooltipTrigger>
        <TooltipContent>{c.publishHint}</TooltipContent>
      </Tooltip>
      <Tooltip shortcut="mod+k">
        <TooltipTrigger render={<Button variant="outline" size="icon" />}>
          <Search aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>
          {c.search}
          <TooltipShortcut />
        </TooltipContent>
      </Tooltip>
    </div>
  );
}

function Sides() {
  const c = useDemo("tooltip");
  return (
    <div className="button-row">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" />}>{c[side]}</TooltipTrigger>
          <TooltipContent side={side}>{c.publishHint}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

export default [Hint, Sides];
