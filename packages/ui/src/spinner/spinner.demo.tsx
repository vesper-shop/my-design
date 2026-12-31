import { Button } from "../button/button";
import { Spinner } from "./spinner";
import { defineDemos } from "../doc";
import doc from "./spinner.doc";

export default defineDemos(doc, {
  BesideText(props) {
    return (
      <p class="button-row">
        <Spinner />
        {props.text.loading}
      </p>
    );
  },

  InButton(props) {
    return (
      <Button disabled>
        <Spinner />
        {props.text.saving}
      </Button>
    );
  },
});
