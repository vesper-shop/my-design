import { FileTree } from "../components/ui/file-tree";
import { useDemo } from "../lib/i18n";

const paths = [
  "src/components/button.tsx",
  "src/components/card.tsx",
  "src/styles/tokens.css",
  "src/main.tsx",
  "tests/",
  "package.json",
];

function Basic() {
  return (
    <FileTree
      aria-label={useDemo("file-tree").label}
      paths={paths}
      defaultExpanded={["src", "src/components"]}
      defaultValue="src/components/button.tsx"
    />
  );
}

export default [Basic];
