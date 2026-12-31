import { FileTree } from "./file-tree";
import { defineDemos } from "../doc";
import doc from "./file-tree.doc";

const paths = [
  "src/components/button.tsx",
  "src/components/card.tsx",
  "src/styles/tokens.css",
  "src/main.tsx",
  "tests/",
  "package.json",
];

export default defineDemos(doc, {
  Basic(props) {
    return (
      <FileTree
        aria-label={props.text.label}
        paths={paths}
        defaultExpanded={["src", "src/components"]}
        announcement={({ type }) =>
          type === "expanded"
            ? props.text.expanded
            : type === "collapsed"
              ? props.text.collapsed
              : null
        }
        defaultValue="src/components/button.tsx"
      />
    );
  },
});
