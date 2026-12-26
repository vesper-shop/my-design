import { useState } from "react";
import { useContent } from "../lib/i18n";
import { SegmentedControl, SegmentedControlItem } from "./ui/segmented-control";
import { Table } from "./ui/table";

export function TypographyStudy({ values }: { values: Record<string, string> }) {
  const content = useContent();
  const [view, setView] = useState("both");
  const c = content.comparison;
  return (
    <>
      <h3 className="subheading">{content.typeScale.title}</h3>
      <Table className="type-scale">
        <thead>
          <tr>
            {content.typeScale.columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {content.typeScale.rows.map((row) => (
            <tr key={row.size}>
              <td
                style={{
                  fontSize: `var(${row.size})`,
                  lineHeight: `var(${row.line})`,
                  fontWeight: `var(${row.weight})`,
                }}
              >
                {row.label}
              </td>
              <td>
                <code>{values[row.size]}</code>
              </td>
              <td>
                <code>{values[row.line]}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="study-heading">
        <div>
          <h3>{c.title}</h3>
          <p className="small muted">{c.description}</p>
        </div>
        <SegmentedControl
          aria-label={c.title}
          value={view}
          onValueChange={(next) => next && setView(next)}
        >
          <SegmentedControlItem value="both">{c.both}</SegmentedControlItem>
          <SegmentedControlItem value="reading">{c.reading}</SegmentedControlItem>
          <SegmentedControlItem value="everyday">{c.everyday}</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="card-grid comparison-grid" data-view={view}>
        {c.variants.map((variant) => (
          <article
            key={variant.id}
            className={`panel comparison-panel--${variant.id}`}
            hidden={view !== "both" && view !== variant.id}
          >
            <p className="meta">{variant.description}</p>
            <div className="comparison-content measure">
              <h4>{c.heading}</h4>
              {c.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <blockquote>{c.quote}</blockquote>
              <p className="meta">{c.meta}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
