import { For, Show } from "solid-js";
import { ArrowLeft, ArrowRight } from "@lucide/solid";
import type { ComponentDoc, DemoText } from "@ui/doc";
import { docs } from "@my-design/ui/docs";
import { Button } from "@my-design/ui/button";
import { CodeBlock } from "@my-design/ui/code-block";
import { Table } from "@my-design/ui/table";
import { createColumnCount, dealColumns } from "../lib/columns";
import { components, content, locale, route } from "../lib/i18n";
import { findComponent, pagePath } from "../lib/metadata";
import { demos } from "../lib/pages";
import { matches } from "../lib/search";

const demosOf = ({ id }: ComponentDoc<string, DemoText>) => Object.entries({ ...demos().get(id) });

function Overview() {
  const columns = createColumnCount([721, 1200]);
  const shown = () => matches().filter(({ id }) => demos().has(id));
  const groups = () =>
    Object.entries(components().groups).filter(([id]) => shown().some(({ group }) => group === id));
  const columnsOf = (group: string) =>
    dealColumns(
      shown().filter((component) => component.group === group),
      columns(),
    );
  return (
    <>
      <header>
        <h1>{components().labels.title}</h1>
        <p class="page-description measure muted">{components().labels.description}</p>
      </header>
      <For each={groups()} keyed={([id]) => id}>
        {(group) => (
          <section class="section" aria-labelledby={group()[0]}>
            <h2 class="section-heading" id={group()[0]}>
              {group()[1]}
            </h2>
            <div class="gallery">
              <For each={columnsOf(group()[0])} keyed={false}>
                {(column) => (
                  <div>
                    <For each={column()}>
                      {(component) => {
                        const [[, Demo]] = demosOf(component);
                        return (
                          <article class="gallery-item">
                            <h3 lang="en">
                              <a href={pagePath(locale(), `components/${component.id}`)}>
                                {component.name}
                              </a>
                            </h3>
                            <div class="demo panel">
                              <Demo text={component.demo[locale()]} locale={locale()} />
                            </div>
                          </article>
                        );
                      }}
                    </For>
                  </div>
                )}
              </For>
            </div>
          </section>
        )}
      </For>
    </>
  );
}

function SiblingLink(props: { component: ComponentDoc<string, DemoText>; rel: "prev" | "next" }) {
  return (
    <Button
      variant="ghost"
      render={(part) => (
        <a
          {...part}
          href={pagePath(locale(), `components/${props.component.id}`)}
          rel={props.rel}
          lang="en"
        />
      )}
    >
      {props.rel === "prev" && <ArrowLeft aria-hidden="true" />}
      {props.component.name}
      {props.rel === "next" && <ArrowRight aria-hidden="true" />}
    </Button>
  );
}

function ComponentPage({ component }: { component: ComponentDoc<string, DemoText> }) {
  const labels = () => components().labels;
  const index = docs.indexOf(component);
  return (
    <>
      <header>
        <div class="split-row">
          <h1 class="library-title" lang="en">
            {component.name}
          </h1>
          <p class="component-links small">
            <a
              href={`https://github.com/vesper-shop/my-design/blob/main/packages/ui/src/${component.id}/${component.id}.tsx`}
            >
              {labels().source}
            </a>
            {component.primitive !== null && (
              <a href={`https://ui-sdk.dev/docs/solid/components/${component.primitive}`}>
                {labels().docs}
              </a>
            )}
          </p>
        </div>
        <p class="page-description measure muted">{component.description[locale()]}</p>
      </header>
      <div class="demo-list">
        {demosOf(component).map(([example, Demo]) => (
          <section class="component-section demo-section">
            <h2 class="small muted">{component.examples[example][locale()]}</h2>
            <div class="demo">
              <Demo text={component.demo[locale()]} locale={locale()} />
            </div>
          </section>
        ))}
      </div>
      <section class="component-section">
        <h2 class="small muted">{labels().props}</h2>
        {component.props.length > 0 ? (
          <Table class="props-table">
            <thead>
              <tr>
                <th>{labels().prop}</th>
                <th>{labels().type}</th>
                <th>{labels().default}</th>
                <th>{labels().about}</th>
              </tr>
            </thead>
            <tbody>
              {component.props.map((prop) => (
                <tr>
                  <td>
                    <code>{prop.name}</code>
                  </td>
                  <td>
                    <code>{prop.type}</code>
                  </td>
                  <td>{"default" in prop ? <code>{prop.default}</code> : "–"}</td>
                  <td>{prop.text[locale()]}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <p class="muted">{labels().noProps}</p>
        )}
      </section>
      <section class="component-section">
        <h2 class="small muted">{labels().usage}</h2>
        <CodeBlock title={`${component.id}.tsx`} code={component.usage} labels={content().labels} />
      </section>
      <nav class="split-row component-siblings" aria-label={labels().more}>
        {index > 0 && <SiblingLink component={docs[index - 1]} rel="prev" />}
        {index < docs.length - 1 && <SiblingLink component={docs[index + 1]} rel="next" />}
      </nav>
    </>
  );
}

export default function ComponentsPage() {
  return (
    <Show when={findComponent(route())} keyed fallback={<Overview />}>
      {(component) => <ComponentPage component={component} />}
    </Show>
  );
}
