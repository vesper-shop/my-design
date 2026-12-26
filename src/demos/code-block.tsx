import { CodeBlock } from "../components/ui/code-block";
import { useContent, useDemo } from "../lib/i18n";

const install = "pnpm install\npnpm dev";
const styles = `.note {
  max-width: var(--measure);
  line-height: var(--leading-reading);
}`;

function Basic() {
  const { labels } = useContent();
  return <CodeBlock title={useDemo("code-block").terminal} code={install} labels={labels} />;
}

function Highlighted() {
  const { labels } = useContent();
  return <CodeBlock title="note.css" code={styles} highlightLines={[2]} labels={labels} />;
}

export default [Basic, Highlighted];
