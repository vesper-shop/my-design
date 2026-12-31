import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "button",
  name: "Button",
  keywords: ["按钮"],
  group: "actions",
  primitive: "button",
  description: {
    en: "Runs an action. One solid button per view, outlined buttons beside it.",
    zh: "执行一个操作。一屏只放一个实心按钮，旁边的用描边。",
  },
  usage: `import { Button } from "@my-design/ui/button";

<Button variant="outline" onClick={save}>
  <Download aria-hidden="true" />
  Download
</Button>`,
  props: [
    {
      name: "variant",
      type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
      default: '"default"',
      text: { en: "How much the button stands out.", zh: "按钮的突出程度。" },
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg" | "icon" | "icon-sm"',
      default: '"default"',
      text: {
        en: "Height and padding. The icon sizes are square.",
        zh: "高度和内边距，icon 两档是正方形。",
      },
    },
    {
      name: "onClick",
      type: "(event) => unknown",
      text: {
        en: "Runs when it is pressed. While a returned promise is pending, the button ignores presses.",
        zh: "按下时执行。返回 Promise 时，完成之前不再响应。",
      },
    },
    {
      name: "render",
      type: "(props, state) => JSX.Element",
      text: {
        en: "Renders another element with the look of a button, such as a link.",
        zh: "换成别的元素渲染，比如链接，外观不变。",
      },
    },
  ],
  examples: {
    Variants: { en: "Variants", zh: "变体" },
    Sizes: { en: "Sizes", zh: "尺寸" },
    WithIcon: { en: "With an icon", zh: "带图标" },
    States: { en: "Disabled and pending", zh: "禁用与等待" },
  },
  demo: {
    en: {
      save: "Save",
      preview: "Preview",
      cancel: "Cancel",
      skip: "Skip",
      delete: "Delete",
      more: "Read more",
      download: "Download",
      next: "Next",
      locked: "Locked",
      publish: "Publish",
      publishing: "Publishing",
    },
    zh: {
      save: "保存",
      preview: "预览",
      cancel: "取消",
      skip: "跳过",
      delete: "删除",
      more: "了解更多",
      download: "下载",
      next: "下一步",
      locked: "已锁定",
      publish: "发布",
      publishing: "正在发布",
    },
  },
});
