import { createEffect, createSignal, For, Show } from "solid-js";
import { RotateCcw } from "@lucide/solid";
import { Button } from "@my-design/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@my-design/ui/segmented-control";
import { Spinner } from "@my-design/ui/spinner";
import { Status } from "@my-design/ui/status";
import { content } from "../lib/i18n";

export function ContentStates() {
  const c = () => content().stateDemo;
  const [state, setState] = createSignal("ready");
  const [retrying, setRetrying] = createSignal(false);
  createEffect(retrying, (pending) => {
    if (!pending) return;
    const timer = setTimeout(() => {
      setRetrying(false);
      setState("ready");
    }, 500);
    return () => clearTimeout(timer);
  });
  return (
    <>
      <SegmentedControl
        aria-label={c().title}
        value={state()}
        onValueChange={(next) => {
          setRetrying(false);
          if (next) setState(next);
        }}
      >
        <For each={c().states} keyed={(item) => item.id}>
          {(item) => <SegmentedControlItem value={item().id}>{item().label}</SegmentedControlItem>}
        </For>
      </SegmentedControl>
      <div class="state-surface" role="status" aria-busy={state() === "loading" ? "true" : "false"}>
        {state() === "ready" && <p>{c().ready}</p>}
        {state() === "loading" && (
          <p data-slot="status">
            <Spinner />
            {c().loading}
          </p>
        )}
        {state() === "empty" && <p class="muted">{c().empty}</p>}
        {state() === "error" && <Status tone="error">{c().error}</Status>}
        {state() === "long" && <p class="card-title">{c().long}</p>}
      </div>
      <Show when={state() === "error"}>
        <Button
          variant="outline"
          onClick={() => {
            setState("loading");
            setRetrying(true);
          }}
        >
          <RotateCcw aria-hidden="true" />
          {c().retry}
        </Button>
      </Show>
    </>
  );
}
