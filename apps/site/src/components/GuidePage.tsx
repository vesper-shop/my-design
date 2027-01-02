import { createSignal, For, Show } from "solid-js";
import { Play } from "@lucide/solid";
import { Button } from "@my-design/ui/button";
import { CodeBlock } from "@my-design/ui/code-block";
import { content } from "../lib/i18n";
import { createTokenValues } from "../lib/tokens";
import { DocumentLinks } from "./Documents";
import { Patterns } from "./Patterns";
import { InlineCode, RuleList } from "./RuleList";
import { Section } from "./Section";
import { Specimens } from "./Specimens";
import { Tile, TileGrid } from "./Tile";
import { TypographyStudy } from "./TypographyStudy";

const spacing: { kind: "compact" | "comfortable" | "generous"; gap: string }[] = [
  { kind: "compact", gap: "8px" },
  { kind: "comfortable", gap: "24px" },
  { kind: "generous", gap: "48px" },
];

export default function GuidePage() {
  const values = createTokenValues();
  const [moved, setMoved] = createSignal(false);
  return (
    <>
      <header>
        <h1>{content().pages.guide.title}</h1>
        <p class="page-description measure muted">{content().pages.guide.subtitle}</p>
      </header>
      <Section id="principles">
        <RuleList rules={content().principles} columns={2} />
      </Section>
      <Section id="color">
        <For each={content().colorGroups}>
          {(group) => (
            <>
              <h3 class="subheading">{group.label}</h3>
              <TileGrid columns={4} phoneColumns={2}>
                <For each={content().colors.filter((color) => color.group === group.id)}>
                  {(color) => (
                    <Tile
                      sample={<div class="sample" style={{ background: `var(${color.token})` }} />}
                      title={<code>{color.token}</code>}
                      text={color.role}
                      code={values()[color.token]}
                    />
                  )}
                </For>
              </TileGrid>
            </>
          )}
        </For>
      </Section>
      <Section id="typography">
        <For each={content().typography}>
          {(type) => (
            <article class="rule-row">
              <div>
                <h3 lang="en">{type.name}</h3>
                <p class="small muted">{type.role}</p>
                <code class="muted">{type.token}</code>
              </div>
              <div>
                <p class="type-sample" style={{ "font-family": `var(${type.token})` }}>
                  {type.sample}
                </p>
                <p class="small muted">{type.detail}</p>
                <Show when={type.kind === "sans"}>
                  <p class="type-weights small">
                    <For each={content().weights}>
                      {(weight) => (
                        <span style={{ "font-weight": weight.value }}>
                          {weight.value} {weight.label}
                        </span>
                      )}
                    </For>
                  </p>
                </Show>
              </div>
            </article>
          )}
        </For>
        <h3 class="subheading">{content().typeRulesTitle}</h3>
        <RuleList rules={content().typeRules} columns={3} />
        <TypographyStudy values={values()} />
      </Section>
      <Section id="structure">
        <h3 class="subheading">{content().structure.spacingTitle}</h3>
        <TileGrid columns={3} phoneColumns={3}>
          {spacing.map(({ kind, gap }) => (
            <Tile
              sample={
                <div class="space-lines" style={{ gap }} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              }
              title={content().structure[kind]}
              text={null}
              code={null}
            />
          ))}
        </TileGrid>
        <h3 class="subheading">{content().structure.radiusTitle}</h3>
        <TileGrid columns={6} phoneColumns={3}>
          <For each={content().radii}>
            {(radius) => (
              <Tile
                sample={<div class="sample" style={{ "border-radius": `var(${radius.token})` }} />}
                title={<code>{radius.token}</code>}
                text={radius.label}
                code={values()[radius.token]}
              />
            )}
          </For>
        </TileGrid>
        <div class="nested-example">
          <div class="sample nested-sample" aria-hidden="true">
            <span />
          </div>
          <p class="small muted">{content().structure.nested}</p>
        </div>
      </Section>
      <Section id="layers">
        <TileGrid columns={4} phoneColumns={2}>
          <For each={content().layers.kinds} keyed={false}>
            {(layer) => (
              <Tile
                sample={
                  <div
                    class="sample"
                    style={{
                      background: `var(${layer().fill})`,
                      "box-shadow": layer().shadow ? `var(${layer().shadow})` : "none",
                    }}
                  />
                }
                title={layer().title}
                text={layer().text}
                code={layer().shadow || layer().fill}
              />
            )}
          </For>
        </TileGrid>
        <h3 class="subheading">{content().layers.rulesTitle}</h3>
        <RuleList rules={content().layers.rules} columns={3} />
        <h3 class="subheading">{content().layers.tokensTitle}</h3>
        <RuleList rules={content().layers.tokens} columns={3} />
      </Section>
      <Section id="motion">
        <TileGrid columns={3} phoneColumns={1}>
          <For each={content().motion} keyed={false}>
            {(motion) => (
              <Tile
                sample={
                  <div
                    class="motion-track"
                    data-moved={moved() ? "true" : "false"}
                    aria-hidden="true"
                  >
                    <span style={{ "transition-duration": `var(${motion().token})` }} />
                  </div>
                }
                title={motion().label}
                text={null}
                code={`${motion().token} ${values()[motion().token]}`}
              />
            )}
          </For>
        </TileGrid>
        <div class="motion-footer">
          <Button variant="outline" onClick={() => setMoved(!moved())}>
            <Play aria-hidden="true" />
            {content().labels.replay}
          </Button>
          <p class="small muted">
            <InlineCode text={content().motionNote} />
          </p>
        </div>
      </Section>
      <Section id="patterns">
        <Patterns />
      </Section>
      <Section id="specimens">
        <Specimens />
        <DocumentLinks />
      </Section>
      <Section id="usage">
        <For each={content().usage.steps} keyed={false}>
          {(step) => (
            <CodeBlock title={step().title} code={step().code} labels={content().labels} />
          )}
        </For>
        <div class="usage-notes measure small muted">
          <For each={content().usage.notes}>
            {(note) => (
              <p>
                <InlineCode text={note} />
              </p>
            )}
          </For>
        </div>
      </Section>
    </>
  );
}
