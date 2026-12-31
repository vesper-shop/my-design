import { Bold, Italic, Star, Underline } from "@lucide/solid";
import { Toggle, ToggleGroup, ToggleIcon } from "./toggle";
import { defineDemos } from "../doc";
import doc from "./toggle.doc";

export default defineDemos(doc, {
  Formatting(props) {
    return (
      <ToggleGroup multiple aria-label={props.text.formatting} defaultValue={["bold"]}>
        <Toggle value="bold" aria-label={props.text.bold}>
          <ToggleIcon>
            <Bold />
          </ToggleIcon>
        </Toggle>
        <Toggle value="italic" aria-label={props.text.italic}>
          <ToggleIcon>
            <Italic />
          </ToggleIcon>
        </Toggle>
        <Toggle value="underline" aria-label={props.text.underline}>
          <ToggleIcon>
            <Underline />
          </ToggleIcon>
        </Toggle>
      </ToggleGroup>
    );
  },

  Single(props) {
    return (
      <Toggle>
        <ToggleIcon>
          <Star />
        </ToggleIcon>
        {props.text.star}
      </Toggle>
    );
  },
});
