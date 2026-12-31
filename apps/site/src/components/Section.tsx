import type { JSX } from "@solidjs/web";
import { content } from "../lib/i18n";

export function Section(props: { id: string; children: JSX.Element }) {
  const section = () => {
    const { sections } = content();
    return sections[sections.findIndex(({ id }) => id === props.id)];
  };
  return (
    <section id={props.id} class="section" aria-labelledby={`${props.id}-heading`}>
      <header class="section-heading">
        <h2 id={`${props.id}-heading`}>{section().title}</h2>
        <p class="measure muted">{section().description}</p>
      </header>
      {props.children}
    </section>
  );
}
