import { Alert, AlertDescription, AlertTitle } from "./alert";
import { defineDemos } from "../doc";
import doc from "./alert.doc";

export default defineDemos(doc, {
  Tones(props) {
    return (
      <div class="stack">
        <Alert>
          <AlertTitle>{props.text.info}</AlertTitle>
          <AlertDescription>{props.text.infoText}</AlertDescription>
        </Alert>
        <Alert tone="success">
          <AlertTitle>{props.text.success}</AlertTitle>
          <AlertDescription>{props.text.successText}</AlertDescription>
        </Alert>
        <Alert tone="warning">
          <AlertTitle>{props.text.warning}</AlertTitle>
          <AlertDescription>{props.text.warningText}</AlertDescription>
        </Alert>
        <Alert tone="error">
          <AlertTitle>{props.text.error}</AlertTitle>
          <AlertDescription>{props.text.errorText}</AlertDescription>
        </Alert>
      </div>
    );
  },
});
