import { Button } from "../components/ui/button";
import { Spinner } from "../components/ui/spinner";
import { useDemo } from "../lib/i18n";

function BesideText() {
  const c = useDemo("spinner");
  return (
    <p data-slot="status">
      <Spinner />
      {c.loading}
    </p>
  );
}

function InButton() {
  const c = useDemo("spinner");
  return (
    <Button disabled>
      <Spinner />
      {c.saving}
    </Button>
  );
}

export default [BesideText, InButton];
