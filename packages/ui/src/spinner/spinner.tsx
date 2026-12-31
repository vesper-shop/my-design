import { LoaderCircle } from "@lucide/solid";
import "./spinner.css";

/** Put it beside text that says what is loading. */
export function Spinner() {
  return <LoaderCircle data-slot="spinner" aria-hidden="true" />;
}
