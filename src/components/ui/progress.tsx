import type { ComponentProps } from "react";
import {
  Progress as ProgressPrimitive,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/react/progress";

export function Progress({
  label,
  ...props
}: Omit<ComponentProps<typeof ProgressPrimitive>, "children"> & { label: string }) {
  return (
    <ProgressPrimitive {...props}>
      <ProgressLabel>{label}</ProgressLabel>
      <ProgressValue />
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive>
  );
}
