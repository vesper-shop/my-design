import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "icon-button",
  name: "Icon Button",
  keywords: ["图标按钮"],
  group: "actions",
  primitive: null,
  description: {
    en: "A button with only an icon. Its name shows in a tooltip and is read by screen readers.",
    zh: "只有图标的按钮。名称显示在提示里，读屏软件也会读出来。",
  },
  usage: `import { IconButton } from "@my-design/ui/icon-button";

<IconButton icon={Share2} label="Share" onClick={share} />`,
  props: [
    { name: "icon", type: "LucideIcon", text: { en: "The icon to draw.", zh: "要画的图标。" } },
    { name: "label", type: "string", text: { en: "The name of the action.", zh: "操作的名称。" } },
    {
      name: "variant",
      type: 'ButtonProps["variant"]',
      default: '"ghost"',
      text: { en: "The same variants as Button.", zh: "和 Button 的变体相同。" },
    },
    {
      name: "size",
      type: '"icon" | "icon-sm"',
      default: '"icon"',
      text: { en: "36 or 30 px square.", zh: "边长 36 或 30 px。" },
    },
  ],
  examples: {
    Variants: { en: "Variants", zh: "变体" },
    SmallAndDisabled: { en: "Small and disabled", zh: "小号与禁用" },
  },
  demo: {
    en: { share: "Share", copy: "Copy", add: "New note", close: "Close", undo: "Undo" },
    zh: { share: "分享", copy: "复制", add: "新建笔记", close: "关闭", undo: "撤销" },
  },
});
