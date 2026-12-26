import { Separator } from "../components/ui/separator";
import { useDemo } from "../lib/i18n";

function Horizontal() {
  const c = useDemo("separator");
  return (
    <div className="stack">
      <p>{c.first}</p>
      <Separator />
      <p>{c.second}</p>
    </div>
  );
}

function Vertical() {
  const c = useDemo("separator");
  return (
    <div className="button-row">
      {c.words}
      <Separator orientation="vertical" />
      {c.minutes}
    </div>
  );
}

export default [Horizontal, Vertical];
