import { For, Show } from "solid-js";
import {
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
  treeFromPaths,
  type TreeItemData,
  type TreeProps,
} from "@ui-sdk/solid/tree";
import { ChevronRight, File, Folder } from "@lucide/solid";
import "./file-tree.css";

function Items(props: { items: TreeItemData[] }) {
  return (
    <For each={props.items}>
      {(item) => (
        <TreeItem value={item.value}>
          <TreeItemLabel>
            <Show when={item.children} fallback={<File aria-hidden="true" />}>
              <TreeItemIndicator>
                <ChevronRight aria-hidden="true" />
              </TreeItemIndicator>
              <Folder aria-hidden="true" />
            </Show>
            <span>{item.label}</span>
          </TreeItemLabel>
          <Show when={item.children}>
            {(children) => (
              <TreeGroup>
                <Items items={children()} />
              </TreeGroup>
            )}
          </Show>
        </TreeItem>
      )}
    </For>
  );
}

/** A path that ends in "/" is an empty folder. */
export function FileTree(
  props: Omit<TreeProps, "children" | "items" | "paths"> & { paths: string[] },
) {
  return (
    <Tree {...props}>
      <Items items={treeFromPaths(props.paths)} />
    </Tree>
  );
}
