import { CodeBlock } from "./code-block";
import { defineDemos } from "../doc";
import doc from "./code-block.doc";

const install = "pnpm install\npnpm dev";
const styles = `.note {
  max-width: var(--measure);
  line-height: var(--leading-reading);
}`;

export default defineDemos(doc, {
  Basic(props) {
    return <CodeBlock title={props.text.terminal} code={install} labels={props.text.labels} />;
  },

  Highlighted(props) {
    return (
      <CodeBlock title="note.css" code={styles} highlightLines={[2]} labels={props.text.labels} />
    );
  },
});
