import { ArrowLeft, Printer } from "lucide-react";
import { useDocuments, useLocale } from "../lib/i18n";
import { pagePath } from "../lib/metadata";
import { Button } from "./ui/button";

export function DocumentLinks() {
  const data = useDocuments();
  const locale = useLocale();
  return (
    <div className="document-links small">
      <h3>{data.labels.title}</h3>
      <ul className="plain-list">
        {data.documents.map((document) => (
          <li key={document.id}>
            <a href={pagePath(locale, `documents/${document.id}`)} target="_blank" rel="noreferrer">
              {document.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DocumentPage({
  document: doc,
}: {
  document: ReturnType<typeof useDocuments>["documents"][number];
}) {
  const { labels } = useDocuments();
  const locale = useLocale();
  return (
    <div className={`document-page document-page--${doc.id}`}>
      <nav className="split-row document-toolbar" aria-label={labels.title}>
        <Button variant="ghost" render={<a href={`${pagePath(locale)}#specimens`} />}>
          <ArrowLeft aria-hidden="true" />
          {labels.back}
        </Button>
        <Button variant="outline" onClick={() => window.print()}>
          <Printer aria-hidden="true" />
          {labels.print}
        </Button>
      </nav>
      <main className="panel document-paper">
        <header>
          <h1>{doc.title}</h1>
          <p className="document-subtitle muted">{doc.subtitle}</p>
          <p className="meta">{doc.meta}</p>
        </header>
        {doc.metrics.length > 0 && (
          <dl className="document-metrics">
            {doc.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="small muted">{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="document-prose">
          {doc.blocks.map((block, index) => {
            if (block.kind === "heading") return <h2 key={index}>{block.text}</h2>;
            if (block.kind === "quote") return <blockquote key={index}>{block.text}</blockquote>;
            if (block.kind === "list")
              return (
                <ul key={index}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            if (block.kind === "code")
              return (
                <pre key={index}>
                  <code>{block.text}</code>
                </pre>
              );
            return <p key={index}>{block.text}</p>;
          })}
        </div>
        <footer className="document-footer meta">{labels.sample}</footer>
      </main>
    </div>
  );
}
