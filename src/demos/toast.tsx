import { Button } from "../components/ui/button";
import { toast } from "../components/ui/toast";
import { useDemo } from "../lib/i18n";

function Types() {
  const c = useDemo("toast");
  return (
    <div className="button-row">
      <Button variant="outline" onClick={() => toast(c.plainText)}>
        {c.plain}
      </Button>
      <Button variant="outline" onClick={() => toast.success(c.successText)}>
        {c.success}
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error(c.errorText, { description: c.errorDetail })}
      >
        {c.error}
      </Button>
    </div>
  );
}

function WithUndo() {
  const c = useDemo("toast");
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast(c.archived, {
          action: { label: c.undo, onAction: () => toast.success(c.restored) },
        })
      }
    >
      {c.archive}
    </Button>
  );
}

export default [Types, WithUndo];
