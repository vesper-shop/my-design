import { For, type Component } from "solid-js";
import { Button } from "@my-design/ui/button";
import type { DemoText } from "@ui/doc";
import calendar from "@ui/calendar/calendar.demo";
import calendarDoc from "@ui/calendar/calendar.doc";
import command from "@ui/command/command.demo";
import commandDoc from "@ui/command/command.doc";
import empty from "@ui/empty/empty.demo";
import emptyDoc from "@ui/empty/empty.doc";
import fileTree from "@ui/file-tree/file-tree.demo";
import fileTreeDoc from "@ui/file-tree/file-tree.doc";
import heatmap from "@ui/heatmap/heatmap.demo";
import heatmapDoc from "@ui/heatmap/heatmap.doc";
import item from "@ui/item/item.demo";
import itemDoc from "@ui/item/item.doc";
import message from "@ui/message/message.demo";
import messageDoc from "@ui/message/message.doc";
import progress from "@ui/progress/progress.demo";
import progressDoc from "@ui/progress/progress.doc";
import radioGroup from "@ui/radio-group/radio-group.demo";
import radioGroupDoc from "@ui/radio-group/radio-group.doc";
import timeline from "@ui/timeline/timeline.demo";
import timelineDoc from "@ui/timeline/timeline.doc";
import { createColumnCount, dealColumns } from "../lib/columns";
import { content, locale } from "../lib/i18n";
import { pagePath, type Locale } from "../lib/metadata";
import { PostCard, SettingsCard } from "./ExampleCards";

function demoCard<Text extends DemoText>(
  Demo: Component<{ text: Text; locale: Locale }>,
  doc: { demo: Record<Locale, Text> },
) {
  return () => (
    <div class="demo panel">
      <Demo text={doc.demo[locale()]} locale={locale()} />
    </div>
  );
}

/** In an order that leaves the columns about equally long. */
const cards: Component[] = [
  PostCard,
  demoCard(timeline.Process, timelineDoc),
  demoCard(heatmap.HalfYear, heatmapDoc),
  demoCard(item.List, itemDoc),
  demoCard(progress.WithValue, progressDoc),
  SettingsCard,
  () => <command.Inline text={commandDoc.demo[locale()]} locale={locale()} />,
  demoCard(calendar.OneDay, calendarDoc),
  demoCard(empty.FirstItem, emptyDoc),
  demoCard(radioGroup.Options, radioGroupDoc),
  demoCard(fileTree.Basic, fileTreeDoc),
  demoCard(message.Conversation, messageDoc),
];

export default function HomePage() {
  const columns = createColumnCount([721, 1040, 1320]);
  return (
    <>
      <header class="home-intro">
        <h1>{content().site.title}</h1>
        <p class="page-description measure muted">{content().site.description}</p>
        <div class="button-row">
          <Button render={(part) => <a {...part} href={pagePath(locale(), "components")} />}>
            {content().home.components}
          </Button>
          <Button
            variant="outline"
            render={(part) => <a {...part} href={pagePath(locale(), "guide")} />}
          >
            {content().home.guide}
          </Button>
        </div>
      </header>
      <section class="gallery home-examples" aria-labelledby="examples">
        <h2 class="visually-hidden" id="examples">
          {content().home.examples}
        </h2>
        <For each={dealColumns(cards, columns())} keyed={false}>
          {(column) => (
            <div>
              <For each={column()}>{(Card) => <Card />}</For>
            </div>
          )}
        </For>
      </section>
    </>
  );
}
