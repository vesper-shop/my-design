import { omit } from "solid-js";
import {
  Progress as ProgressPrimitive,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  type ProgressState,
  type ProgressOptions,
} from "@ui-sdk/solid/progress";
import type { ElementProps } from "../part";
import "./progress.css";

export function Progress(
  props: ElementProps<"div", ProgressState, ProgressOptions> & { label: string },
) {
  return (
    <ProgressPrimitive {...omit(props, "label")}>
      <ProgressLabel>{props.label}</ProgressLabel>
      <ProgressValue />
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive>
  );
}
