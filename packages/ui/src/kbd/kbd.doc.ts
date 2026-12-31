import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "kbd",
  name: "Kbd",
  keywords: ["按键", "键帽", "shortcut"],
  group: "display",
  primitive: null,
  description: { en: "A key on the keyboard.", zh: "键盘上的一个键。" },
  usage: `import { Kbd } from "@my-design/ui/kbd";

<Kbd>⌘</Kbd> <Kbd>K</Kbd>`,
  props: [],
  examples: { Shortcuts: { en: "Shortcuts", zh: "快捷键" } },
  demo: {
    en: { search: "Search", save: "Save", close: "Close" },
    zh: { search: "搜索", save: "保存", close: "关闭" },
  },
});
