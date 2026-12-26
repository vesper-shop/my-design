import type { ComponentProps } from "react";
import {
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
  treeFromPaths,
  type TreeItemData,
} from "@ui-sdk/react/tree";
import { ChevronRight, File, Folder } from "lucide-react";

function Items({ items }: { items: TreeItemData[] }) {
  return items.map(({ value, label, children }) => (
    <TreeItem key={value} value={value}>
      <TreeItemLabel>
        {children && (
          <TreeItemIndicator>
            <ChevronRight aria-hidden="true" />
          </TreeItemIndicator>
        )}
        {children ? <Folder aria-hidden="true" /> : <File aria-hidden="true" />}
        <span>{label}</span>
      </TreeItemLabel>
      {children && (
        <TreeGroup>
          <Items items={children} />
        </TreeGroup>
      )}
    </TreeItem>
  ));
}

/** A path that ends in "/" is an empty folder. */
export function FileTree({
  paths,
  ...props
}: Omit<ComponentProps<typeof Tree>, "children" | "items" | "paths"> & { paths: string[] }) {
  return (
    <Tree paths={paths} {...props}>
      <Items items={treeFromPaths(paths)} />
    </Tree>
  );
}
