import { Match, Switch } from "solid-js";
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ui-sdk/solid/toast";
import { X } from "@lucide/solid";
import { Button } from "../button/button";
import { IconButton } from "../icon-button/icon-button";
import { Spinner } from "../spinner/spinner";
import { StatusIcon } from "../status/status";
import "./toast.css";

export { toast } from "@ui-sdk/solid/toast";

function ToastIcon(props: { type: string | undefined }) {
  return (
    <Switch>
      <Match when={props.type === "loading"}>
        <Spinner />
      </Match>
      <Match when={props.type === "info"}>
        <StatusIcon tone="info" />
      </Match>
      <Match when={props.type === "success"}>
        <StatusIcon tone="success" />
      </Match>
      <Match when={props.type === "warning"}>
        <StatusIcon tone="warning" />
      </Match>
      <Match when={props.type === "error"}>
        <StatusIcon tone="error" />
      </Match>
    </Switch>
  );
}

/** Render once near the root of the app, then call toast() from anywhere. */
export function Toaster(props: { label: string; closeLabel: string }) {
  return (
    <ToastRegion aria-label={props.label}>
      {(item) => (
        <Toast>
          <ToastIcon type={item.type} />
          <div data-slot="toast-body">
            <ToastTitle />
            <ToastDescription />
          </div>
          <ToastAction render={(part) => <Button variant="outline" size="sm" {...part} />} />
          <ToastClose
            render={(part) => (
              <IconButton icon={X} label={props.closeLabel} size="icon-sm" {...part} />
            )}
          />
        </Toast>
      )}
    </ToastRegion>
  );
}
