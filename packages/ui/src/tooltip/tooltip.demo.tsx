import { Search } from "@lucide/solid";
import { Button } from "../button/button";
import { Tooltip, TooltipContent, TooltipShortcut, TooltipTrigger } from "./tooltip";
import { defineDemos } from "../doc";
import doc from "./tooltip.doc";

const sides: ("top" | "right" | "bottom" | "left")[] = ["top", "right", "bottom", "left"];

export default defineDemos(doc, {
  Hint(props) {
    return (
      <div class="button-row">
        <Tooltip>
          <TooltipTrigger render={(part) => <Button {...part} />}>
            {props.text.publish}
          </TooltipTrigger>
          <TooltipContent>{props.text.publishHint}</TooltipContent>
        </Tooltip>
        <Tooltip shortcut="mod+k">
          <TooltipTrigger render={(part) => <Button variant="outline" size="icon" {...part} />}>
            <Search aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent>
            {props.text.search}
            <TooltipShortcut />
          </TooltipContent>
        </Tooltip>
      </div>
    );
  },

  Sides(props) {
    return (
      <div class="button-row">
        {sides.map((side) => (
          <Tooltip>
            <TooltipTrigger render={(part) => <Button variant="outline" {...part} />}>
              {props.text[side]}
            </TooltipTrigger>
            <TooltipContent side={side}>{props.text.publishHint}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    );
  },
});
