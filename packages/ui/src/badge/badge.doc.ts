import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "badge",
  name: "Badge",
  keywords: ["标签", "徽标", "label"],
  group: "display",
  primitive: null,
  description: {
    en: "A short label for a kind or a state. It cannot be pressed.",
    zh: "标明类别或状态的短标签，不能点击。",
  },
  usage: `import { Badge } from "@my-design/ui/badge";

<Badge variant="outline">Draft</Badge>`,
  props: [
    {
      name: "variant",
      type: '"default" | "secondary" | "outline" | "success" | "warning" | "destructive"',
      default: '"secondary"',
      text: {
        en: "How much the label stands out, or the state it names.",
        zh: "标签的突出程度，或者它表示的状态。",
      },
    },
  ],
  examples: {
    Variants: { en: "Variants", zh: "变体" },
    WithIcon: { en: "With an icon", zh: "带图标" },
  },
  demo: {
    en: {
      new: "New",
      draft: "Draft",
      archived: "Archived",
      published: "Published",
      pending: "Needs review",
      failed: "Failed",
      locked: "Locked",
    },
    zh: {
      new: "新",
      draft: "草稿",
      archived: "已归档",
      published: "已发布",
      pending: "待检查",
      failed: "失败",
      locked: "已锁定",
    },
  },
});
