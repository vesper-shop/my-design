import { useState } from "react";
import { Play } from "lucide-react";
import { useContent } from "../lib/i18n";
import { useTokenValues } from "../lib/tokens";
import { DocumentLinks } from "./Documents";
import { Patterns } from "./Patterns";
import { Section } from "./Section";
import { Specimens } from "./Specimens";
import { TypographyStudy } from "./TypographyStudy";
import { Button } from "./ui/button";
import { CodeBlock } from "./ui/code-block";
import { Table } from "./ui/table";

function inlineCode(text: string) {
  return text.split("`").map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part));
}

function RuleList({ rules }: { rules: { title: string; text: string }[] }) {
  return (
    <dl className="principles">
      {rules.map((rule) => (
        <div key={rule.title}>
          <dt>{rule.title}</dt>
          <dd className="muted">{inlineCode(rule.text)}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DesignPage({ dark }: { dark: boolean }) {
  const content = useContent();
  const values = useTokenValues(dark);
  const [moved, setMoved] = useState(false);
  return (
    <>
      <header>
        <h1 lang="en">{content.site.name}</h1>
        <p className="page-description measure muted">{content.site.description}</p>
      </header>
      <Section id="principles">
        <RuleList rules={content.principles} />
      </Section>
      <Section id="color">
        <div className="palette-strip" aria-hidden="true">
          {content.colors
            .filter((color) => !color.token.startsWith("--color-primary"))
            .map((color) => (
              <span key={color.token} style={{ background: `var(${color.token})` }} />
            ))}
        </div>
        <Table className="color-table">
          <thead>
            <tr>
              <th>{content.labels.token}</th>
              <th>{content.labels.value}</th>
              <th>{content.labels.role}</th>
            </tr>
          </thead>
          {content.colorGroups.map((group) => (
            <tbody key={group.id}>
              <tr>
                <th colSpan={3} scope="rowgroup">
                  {group.label}
                </th>
              </tr>
              {content.colors
                .filter((color) => color.group === group.id)
                .map((color) => (
                  <tr key={color.token}>
                    <td>
                      <span
                        className="color-swatch"
                        style={{ background: `var(${color.token})` }}
                        aria-hidden="true"
                      />
                      <code>{color.token}</code>
                    </td>
                    <td>
                      <code>{values[color.token]}</code>
                    </td>
                    <td>{color.role}</td>
                  </tr>
                ))}
            </tbody>
          ))}
        </Table>
      </Section>
      <Section id="typography">
        {content.typography.map((type) => (
          <article className="rule-row" key={type.token}>
            <div>
              <h3 lang="en">{type.name}</h3>
              <p className="small muted">{type.role}</p>
              <code className="muted">{type.token}</code>
            </div>
            <div>
              <p className="type-sample" style={{ fontFamily: `var(${type.token})` }}>
                {type.sample}
              </p>
              <p className="small muted">{type.detail}</p>
              {type.kind === "sans" && (
                <p className="type-weights small">
                  {content.weights.map((weight) => (
                    <span key={weight.value} style={{ fontWeight: weight.value }}>
                      {weight.value} {weight.label}
                    </span>
                  ))}
                </p>
              )}
            </div>
          </article>
        ))}
        <h3 className="subheading">{content.typeRulesTitle}</h3>
        <RuleList rules={content.typeRules} />
        <TypographyStudy values={values} />
      </Section>
      <Section id="structure">
        <h3 className="subheading">{content.structure.spacingTitle}</h3>
        <div className="space-examples">
          {(["compact", "comfortable", "generous"] as const).map((kind) => (
            <div key={kind}>
              <div className={`space-lines space-lines--${kind}`} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <p className="small muted">{content.structure[kind]}</p>
            </div>
          ))}
        </div>
        <h3 className="subheading">{content.structure.radiusTitle}</h3>
        <div className="radius-grid">
          {content.radii.map((radius) => (
            <div key={radius.token}>
              <div className="radius-sample" style={{ borderRadius: `var(${radius.token})` }}>
                <code>{values[radius.token]}</code>
              </div>
              <code>{radius.token}</code>
              <p className="small muted">{radius.label}</p>
            </div>
          ))}
        </div>
        <div className="nested-example">
          <div className="nested-sample" aria-hidden="true">
            <span />
          </div>
          <p className="small muted">{content.structure.nested}</p>
        </div>
        <h3 className="subheading">{content.structure.shadowTitle}</h3>
        <div className="shadow-grid">
          {content.shadows.map((shadow) => (
            <div className="panel" style={{ boxShadow: `var(${shadow.token})` }} key={shadow.token}>
              <p>{shadow.label}</p>
              <code className="muted">{shadow.token}</code>
            </div>
          ))}
        </div>
      </Section>
      <Section id="motion">
        <div className="motion-grid" data-moved={moved}>
          {content.motion.map((motion) => (
            <div key={motion.token}>
              <div className="motion-track" aria-hidden="true">
                <span
                  className="motion-object"
                  style={{ transitionDuration: `var(${motion.token})` }}
                />
              </div>
              <p>{motion.label}</p>
              <p className="muted">
                <code>
                  {motion.token} {values[motion.token]}
                </code>
              </p>
            </div>
          ))}
        </div>
        <div className="motion-footer">
          <Button variant="outline" onClick={() => setMoved(!moved)}>
            <Play aria-hidden="true" />
            {content.labels.replay}
          </Button>
          <p className="small muted">{inlineCode(content.motionNote)}</p>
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
        <CodeBlock
          title={content.usage.title}
          code={content.usage.importCode}
          labels={content.labels}
        />
        <CodeBlock
          title={content.usage.exampleTitle}
          code={content.usage.exampleCode}
          highlightLines={content.usage.highlightLines}
          labels={content.labels}
        />
        <div className="usage-notes measure small muted">
          {content.usage.notes.map((note) => (
            <p key={note}>{inlineCode(note)}</p>
          ))}
        </div>
      </Section>
    </>
  );
}
