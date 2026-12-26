import type { ComponentType } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { library } from "../content/library";
import { useComponents, useContent, useLocale } from "../lib/i18n";
import { findComponent, pagePath } from "../lib/metadata";
import { Button } from "./ui/button";
import { CodeBlock } from "./ui/code-block";
import { Table } from "./ui/table";

type LibraryComponent = (typeof library)[number];

const demos = import.meta.glob<ComponentType[]>("../demos/*.tsx", {
  eager: true,
  import: "default",
});
const demosOf = ({ id }: LibraryComponent) => demos[`../demos/${id}.tsx`];

function Overview() {
  const { labels, groups } = useComponents();
  const locale = useLocale();
  return (
    <>
      <header>
        <h1 className="library-title">{labels.title}</h1>
        <p className="page-description measure muted">{labels.description}</p>
      </header>
      {Object.entries(groups).map(([id, title]) => (
        <section className="section" key={id} aria-labelledby={id}>
          <h2 className="section-heading" id={id}>
            {title}
          </h2>
          <div className="card-grid">
            {library
              .filter((component) => component.group === id)
              .map((component) => {
                const [Demo] = demosOf(component);
                return (
                  <article className="gallery-item" key={component.id}>
                    <h3>
                      <a href={pagePath(locale, `components/${component.id}`)}>{component.name}</a>
                    </h3>
                    <div className="demo panel">
                      <Demo />
                    </div>
                  </article>
                );
              })}
          </div>
        </section>
      ))}
    </>
  );
}

function SiblingLink({ component, rel }: { component: LibraryComponent; rel: "prev" | "next" }) {
  return (
    <Button
      variant="ghost"
      render={<a href={pagePath(useLocale(), `components/${component.id}`)} rel={rel} />}
    >
      {rel === "prev" && <ArrowLeft aria-hidden="true" />}
      {component.name}
      {rel === "next" && <ArrowRight aria-hidden="true" />}
    </Button>
  );
}

function ComponentPage({ component }: { component: LibraryComponent }) {
  const content = useContent();
  const { labels, components } = useComponents();
  const text = components[component.id];
  const index = library.indexOf(component);
  return (
    <>
      <header>
        <h1 className="library-title" lang="en">
          {component.name}
        </h1>
        <p className="page-description measure muted">{text.description}</p>
        <p className="component-links small">
          <a
            href={`https://github.com/vesper-shop/my-design/blob/main/src/components/ui/${component.id}.tsx`}
          >
            {labels.source}
          </a>
          {"docs" in component && (
            <a href={`https://ui-sdk.dev/docs/react/components/${component.docs}`}>{labels.docs}</a>
          )}
        </p>
      </header>
      {demosOf(component).map((Demo, position) => (
        <section className="component-section demo-section" key={text.examples[position]}>
          <h2 className="small muted">{text.examples[position]}</h2>
          <div className="demo">
            <Demo />
          </div>
        </section>
      ))}
      <section className="component-section">
        <h2 className="small muted">{labels.props}</h2>
        {component.props.length > 0 ? (
          <Table className="props-table">
            <thead>
              <tr>
                <th>{labels.prop}</th>
                <th>{labels.type}</th>
                <th>{labels.default}</th>
                <th>{labels.about}</th>
              </tr>
            </thead>
            <tbody>
              {component.props.map((prop, position) => (
                <tr key={prop.name}>
                  <td>
                    <code>{prop.name}</code>
                  </td>
                  <td>
                    <code>{prop.type}</code>
                  </td>
                  <td>{"default" in prop ? <code>{prop.default}</code> : "–"}</td>
                  <td>{text.props[position]}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <p className="muted">{labels.noProps}</p>
        )}
      </section>
      <section className="component-section">
        <h2 className="small muted">{labels.usage}</h2>
        <CodeBlock
          title={`${component.id}.tsx`}
          code={component.usage}
          labels={content.labels}
          key={component.id}
        />
      </section>
      <nav className="split-row component-siblings" aria-label={labels.more}>
        {index > 0 && <SiblingLink component={library[index - 1]} rel="prev" />}
        {index < library.length - 1 && <SiblingLink component={library[index + 1]} rel="next" />}
      </nav>
    </>
  );
}

export default function LibraryPage({ route }: { route: string }) {
  const component = findComponent(route);
  return component ? <ComponentPage component={component} key={component.id} /> : <Overview />;
}
