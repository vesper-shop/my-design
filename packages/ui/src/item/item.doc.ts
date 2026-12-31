import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "item",
  name: "Item",
  keywords: ["列表项", "列表", "list", "row"],
  group: "display",
  primitive: null,
  description: {
    en: "One row of a list: a picture or icon, a title with a note, and actions.",
    zh: "列表里的一行：图片或图标、标题和说明，以及操作。",
  },
  usage: `import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@my-design/ui/item";

<ItemGroup>
  <Item>
    <ItemContent>
      <ItemTitle>MacBook</ItemTitle>
      <ItemDescription>Ningbo, now</ItemDescription>
    </ItemContent>
    <ItemActions>…</ItemActions>
  </Item>
</ItemGroup>`,
  props: [],
  examples: { List: { en: "In a list", zh: "组成列表" } },
  demo: {
    en: {
      signOut: "Sign out",
      devices: [
        ["laptop", "MacBook", "This device"],
        ["phone", "iPhone", "Last used on Sunday"],
      ],
    },
    zh: {
      signOut: "退出登录",
      devices: [
        ["laptop", "MacBook", "当前设备"],
        ["phone", "iPhone", "周日用过"],
      ],
    },
  },
});
