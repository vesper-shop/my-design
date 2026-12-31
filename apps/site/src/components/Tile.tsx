import { Show } from "solid-js";
import type { JSX } from "@solidjs/web";

/** A sample with its caption: every value in the guide is shown this way. */
export function Tile(props: {
  sample: JSX.Element;
  title: JSX.Element;
  text: string | null;
  code: string | null;
}) {
  return (
    <li>
      {props.sample}
      <p>{props.title}</p>
      <Show when={props.text}>
        <p class="small muted">{props.text}</p>
      </Show>
      <Show when={props.code}>
        <code class="muted">{props.code}</code>
      </Show>
    </li>
  );
}

export function TileGrid(props: { columns: number; phoneColumns: number; children: JSX.Element }) {
  return (
    <ul
      class="card-grid plain-list"
      style={{ "--columns": props.columns, "--phone-columns": props.phoneColumns }}
    >
      {props.children}
    </ul>
  );
}
