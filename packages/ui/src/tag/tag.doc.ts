import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "tag",
  name: "Tag",
  keywords: ["标签", "chip", "filter"],
  group: "display",
  primitive: null,
  description: {
    en: "A label the reader added and can take away, such as a filter. For a fixed label, use a Badge.",
    zh: "自己加上、也能去掉的标签，比如筛选条件。固定的标签用 Badge。",
  },
  usage: `import { Tag } from "@my-design/ui/tag";

<Tag removeLabel="Remove design" onRemove={() => remove("design")}>design</Tag>`,
  props: [
    {
      name: "onRemove",
      type: "() => void",
      text: { en: "Runs when the cross is pressed.", zh: "按下叉号时调用。" },
    },
    {
      name: "removeLabel",
      type: "string",
      text: {
        en: "Name of the cross, with the name of the tag in it.",
        zh: "叉号的名称，要包含标签名。",
      },
    },
  ],
  examples: { Filters: { en: "Active filters", zh: "筛选条件" } },
  demo: {
    en: { remove: "Remove", restore: "Restore", tags: ["design", "notes", "photos"] },
    zh: { remove: "移除", restore: "恢复", tags: ["设计", "笔记", "照片"] },
  },
});
