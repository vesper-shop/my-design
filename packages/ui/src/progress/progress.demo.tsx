import { createSignal } from "solid-js";
import { Button } from "../button/button";
import { Progress } from "./progress";
import { defineDemos } from "../doc";
import doc from "./progress.doc";

export default defineDemos(doc, {
  WithValue(props) {
    const [value, setValue] = createSignal(40);
    return (
      <div class="stack">
        <Progress label={props.text.upload} value={value()} />
        <div class="button-row">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setValue(value() === 100 ? 0 : value() + 20)}
          >
            {props.text.add}
          </Button>
        </div>
      </div>
    );
  },

  UnknownLength(props) {
    return <Progress label={props.text.index} value={null} />;
  },
});
