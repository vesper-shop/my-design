import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useContent } from "../lib/i18n";
import { Button } from "./ui/button";
import { SegmentedControl, SegmentedControlItem } from "./ui/segmented-control";
import { Spinner } from "./ui/spinner";
import { Status } from "./ui/status";

export function ContentStates() {
  const c = useContent().stateDemo;
  const [state, setState] = useState("ready");
  const [retrying, setRetrying] = useState(false);
  useEffect(() => {
    if (!retrying) return;
    const timer = setTimeout(() => {
      setRetrying(false);
      setState("ready");
    }, 500);
    return () => clearTimeout(timer);
  }, [retrying]);
  return (
    <>
      <SegmentedControl
        aria-label={c.title}
        value={state}
        onValueChange={(next) => {
          setRetrying(false);
          if (next) setState(next);
        }}
      >
        {c.states.map(({ id, label }) => (
          <SegmentedControlItem key={id} value={id}>
            {label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <div className="state-surface" role="status" aria-busy={state === "loading"}>
        {state === "ready" && <p>{c.ready}</p>}
        {state === "loading" && (
          <p data-slot="status">
            <Spinner />
            {c.loading}
          </p>
        )}
        {state === "empty" && <p className="muted">{c.empty}</p>}
        {state === "error" && <Status tone="error">{c.error}</Status>}
        {state === "long" && <p className="card-title">{c.long}</p>}
      </div>
      {state === "error" && (
        <Button
          variant="outline"
          onClick={() => {
            setState("loading");
            setRetrying(true);
          }}
        >
          <RotateCcw aria-hidden="true" />
          {c.retry}
        </Button>
      )}
    </>
  );
}
