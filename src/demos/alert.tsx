import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { useDemo } from "../lib/i18n";

function Tones() {
  const c = useDemo("alert");
  return (
    <div className="stack">
      <Alert>
        <AlertTitle>{c.info}</AlertTitle>
        <AlertDescription>{c.infoText}</AlertDescription>
      </Alert>
      <Alert tone="success">
        <AlertTitle>{c.success}</AlertTitle>
        <AlertDescription>{c.successText}</AlertDescription>
      </Alert>
      <Alert tone="warning">
        <AlertTitle>{c.warning}</AlertTitle>
        <AlertDescription>{c.warningText}</AlertDescription>
      </Alert>
      <Alert tone="error">
        <AlertTitle>{c.error}</AlertTitle>
        <AlertDescription>{c.errorText}</AlertDescription>
      </Alert>
    </div>
  );
}

export default [Tones];
