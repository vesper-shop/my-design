import { For, Show } from "solid-js";
import { Maximize2 } from "@lucide/solid";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@my-design/ui/dialog";
import { content } from "../lib/i18n";

interface Sample {
  id: string;
  kind: string;
  title: string;
  heading: string;
  paragraphs: string[];
  items: string[];
  meta: string;
}

function SpecimenBody(props: { sample: Sample; paragraphs: string[] }) {
  return (
    <div class={`specimen-prose specimen-prose--${props.sample.kind}`}>
      <For each={props.paragraphs}>{(paragraph) => <p>{paragraph}</p>}</For>
      <Show when={props.sample.items.length > 0}>
        <ul class="plain-list">
          <For each={props.sample.items}>{(item) => <li>{item}</li>}</For>
        </ul>
      </Show>
    </div>
  );
}

export function Specimens() {
  return (
    <div class="card-grid" style={{ "--columns": 3 }}>
      <For each={content().samples} keyed={(sample) => sample.id}>
        {(sample) => (
          <Dialog>
            <DialogTrigger class="panel specimen-trigger">
              <span class="card-title">{sample().heading}</span>
              <SpecimenBody sample={sample()} paragraphs={sample().paragraphs.slice(0, 1)} />
              <span class="split-row meta">
                {sample().title} · {sample().meta}
                <Maximize2 aria-hidden="true" />
              </span>
            </DialogTrigger>
            <DialogContent size="reading" closeLabel={content().labels.close}>
              <DialogHeader>
                <DialogTitle>{sample().heading}</DialogTitle>
                <p class="meta">
                  {sample().title} · {sample().meta}
                </p>
              </DialogHeader>
              <SpecimenBody sample={sample()} paragraphs={sample().paragraphs} />
            </DialogContent>
          </Dialog>
        )}
      </For>
    </div>
  );
}
