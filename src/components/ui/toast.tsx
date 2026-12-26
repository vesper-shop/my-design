import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ui-sdk/react/toast";
import { X } from "lucide-react";
import { Button } from "./button";
import { IconButton } from "./icon-button";
import { Spinner } from "./spinner";
import { StatusIcon } from "./status";

export { toast } from "@ui-sdk/react/toast";

function ToastIcon({ type }: { type: string | undefined }) {
  switch (type) {
    case "loading":
      return <Spinner />;
    case "info":
    case "success":
    case "warning":
    case "error":
      return <StatusIcon tone={type} />;
    default:
      return null;
  }
}

/** Render once near the root of the app, then call toast() from anywhere. */
export function Toaster({ label, closeLabel }: { label: string; closeLabel: string }) {
  return (
    <ToastRegion aria-label={label}>
      {({ type }) => (
        <Toast>
          <ToastIcon type={type} />
          <div data-slot="toast-body">
            <ToastTitle />
            <ToastDescription />
          </div>
          <ToastAction render={<Button variant="outline" size="sm" />} />
          <ToastClose render={<IconButton icon={X} label={closeLabel} size="icon-sm" />} />
        </Toast>
      )}
    </ToastRegion>
  );
}
