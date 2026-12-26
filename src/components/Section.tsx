import type { ReactNode } from "react";
import { useContent } from "../lib/i18n";

export function Section({ id, children }: { id: string; children: ReactNode }) {
  const content = useContent();
  const section = content.sections.find((section) => section.id === id)!;
  return (
    <section id={id} className="section" aria-labelledby={`${id}-heading`}>
      <header className="section-heading">
        <h2 id={`${id}-heading`}>{section.title}</h2>
        <p className="measure muted">{section.description}</p>
      </header>
      {children}
    </section>
  );
}
