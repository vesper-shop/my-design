import { createSignal, For, Show } from "solid-js";
import { ArrowUpRight, Send } from "@lucide/solid";
import { Badge } from "@my-design/ui/badge";
import { Button } from "@my-design/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@my-design/ui/segmented-control";
import english from "../content/stickers.json";
import chinese from "../content/stickers.zh.json";
import sheet from "../content/sticker-sheet.json";
import { content, locale } from "../lib/i18n";
import { portraitImage, sheetSrc, stickerSrc } from "../lib/stickers";
import { Section } from "./Section";
import { Viewer } from "./Viewer";
import type { Picture } from "./Viewer";
import "../styles/stickers.css";

/** Decorative copies of stickers in the grid. */
const around = ["sticker-01", "sticker-06", "sticker-23"];

const c = () => (locale() === "zh" ? chinese : english);
const stickers = () =>
  c().items.map((item) => ({ ...item, src: stickerSrc(item.id), width: 320, height: 320 }));

function PictureButton(props: { picture: Picture; onOpen: () => void }) {
  return (
    <button
      type="button"
      class="picture"
      aria-label={`${content().labels.preview}: ${props.picture.title}`}
      onClick={() => props.onOpen()}
    >
      <img
        src={props.picture.src}
        alt={props.picture.alt}
        width={props.picture.width}
        height={props.picture.height}
        loading="lazy"
      />
    </button>
  );
}

function Notes(props: { notes: { label: string; text: string }[] }) {
  return (
    <dl class="notes">
      <For each={props.notes}>
        {(note) => (
          <>
            <dt>{note.label}</dt>
            <dd class="muted">{note.text}</dd>
          </>
        )}
      </For>
    </dl>
  );
}

function Character() {
  const character = () => c().character;
  return (
    <>
      <dl class="facts" aria-label={character().profileTitle}>
        <For each={character().facts}>
          {(fact) => (
            <div class="panel">
              <dt class="small muted">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          )}
        </For>
      </dl>
      <h3 class="subheading">{character().appearanceTitle}</h3>
      <Notes notes={character().appearance} />
      <h3 class="subheading">{character().habitsTitle}</h3>
      <ul class="habits muted">
        <For each={character().habits}>{(habit) => <li>{habit}</li>}</For>
      </ul>
      <h3 class="subheading">{character().personalityTitle}</h3>
      <div class="card-grid">
        <For each={character().personality}>
          {(trait) => (
            <article class="panel trait">
              <h4>{trait.title}</h4>
              <p>{trait.text}</p>
              <div class="muted">
                <p class="small">{trait.sceneTitle}</p>
                <p>{trait.scene}</p>
              </div>
            </article>
          )}
        </For>
      </div>
    </>
  );
}

function Wardrobe(props: { onOpen: (id: string) => void }) {
  const wardrobe = () => c().wardrobe;
  const [selected, setSelected] = createSignal(english.wardrobe.outfits[0].id);
  const outfit = () => {
    const { outfits } = wardrobe();
    return outfits[outfits.findIndex(({ id }) => id === selected())];
  };
  return (
    <>
      <SegmentedControl
        aria-label={wardrobe().selectorLabel}
        value={selected()}
        onValueChange={(next) => next && setSelected(next)}
      >
        <For each={wardrobe().outfits} keyed={({ id }) => id}>
          {(item) => <SegmentedControlItem value={item().id}>{item().label}</SegmentedControlItem>}
        </For>
      </SegmentedControl>
      <div class="outfit">
        <PictureButton picture={outfit()} onOpen={() => props.onOpen(outfit().id)} />
        <div class="stack">
          <h3>{outfit().title}</h3>
          <p>{outfit().description}</p>
          <Show when={outfit().details.length > 0}>
            <Notes notes={outfit().details} />
          </Show>
        </div>
      </div>
    </>
  );
}

export default function StickersPage() {
  const [viewed, setViewed] = createSignal<string | null>(null);
  const sets = (): Picture[][] => [
    stickers(),
    c().wardrobe.outfits,
    c().gallery.flatMap(({ pictures }) => pictures),
  ];
  const viewedSet = () =>
    sets()
      .filter((set) => set.some(({ id }) => id === viewed()))
      .flat();
  return (
    <>
      <header class="vesper">
        <div>
          <h1>{content().pages.stickers.title}</h1>
          <p class="page-description measure muted">
            {c().alias} · {content().pages.stickers.subtitle}
          </p>
          <div class="button-row vesper-keywords">
            <For each={c().keywords}>{(keyword) => <Badge>{keyword}</Badge>}</For>
          </div>
          <div class="button-row">
            <Button
              render={(part) => (
                <a {...part} href={sheet.telegram} target="_blank" rel="noreferrer" />
              )}
            >
              <Send aria-hidden="true" />
              {c().telegram}
            </Button>
            <Button
              variant="outline"
              render={(part) => <a {...part} href={sheetSrc} target="_blank" rel="noreferrer" />}
            >
              {c().sheet}
              <ArrowUpRight aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div class="vesper-portrait">
          <img
            src={c().portrait.src}
            {...portraitImage(c().portrait)}
            fetchpriority="high"
            alt={c().portrait.alt}
            width={c().portrait.width}
            height={c().portrait.height}
          />
          {around.map((id) => (
            <img src={stickerSrc(id)} alt="" width={320} height={320} />
          ))}
        </div>
      </header>
      <Section id="stickers">
        <ul class="plain-list sticker-grid">
          <For each={stickers()} keyed={({ id }) => id}>
            {(sticker) => (
              <li>
                <PictureButton picture={sticker()} onOpen={() => setViewed(sticker().id)} />
                <span class="small">{sticker().title}</span>
              </li>
            )}
          </For>
        </ul>
      </Section>
      <Section id="character">
        <Character />
      </Section>
      <Section id="wardrobe">
        <Wardrobe onOpen={setViewed} />
      </Section>
      <Section id="gallery">
        <For each={c().gallery}>
          {(group) => (
            <>
              <h3 class="subheading">{group.title}</h3>
              <div class="gallery" data-count={group.pictures.length}>
                <For each={group.pictures}>
                  {(picture) => (
                    <figure>
                      <PictureButton picture={picture} onOpen={() => setViewed(picture.id)} />
                      <figcaption class="small muted">{picture.title}</figcaption>
                    </figure>
                  )}
                </For>
              </div>
            </>
          )}
        </For>
      </Section>
      <Viewer pictures={viewedSet()} selected={viewed()} onSelect={setViewed} />
    </>
  );
}
