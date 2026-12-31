import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "toggle",
  name: "Toggle",
  keywords: ["切换按钮", "按下"],
  group: "actions",
  primitive: "toggle",
  description: {
    en: "A button that stays down until it is pressed again. In a group, one or several can be down.",
    zh: "按下后保持按下，再按一次才弹起。成组时可以单选或多选。",
  },
  usage: `import { Toggle, ToggleGroup, ToggleIcon } from "@my-design/ui/toggle";

<ToggleGroup multiple aria-label="Formatting">
  <Toggle value="bold" aria-label="Bold">
    <ToggleIcon>
      <Bold />
    </ToggleIcon>
  </Toggle>
</ToggleGroup>`,
  props: [
    {
      name: "Toggle.pressed",
      type: "boolean",
      text: { en: "Whether it is down.", zh: "是否按下。" },
    },
    {
      name: "Toggle.onPressedChange",
      type: "(pressed: boolean, details) => void",
      text: { en: "Runs when it goes down or up.", zh: "按下或弹起时执行。" },
    },
    {
      name: "ToggleGroup.value",
      type: "string[]",
      text: { en: "The values that are down.", zh: "当前按下的各项的值。" },
    },
    {
      name: "ToggleGroup.multiple",
      type: "boolean",
      default: "false",
      text: { en: "Lets several be down at once.", zh: "允许同时按下多项。" },
    },
  ],
  examples: {
    Formatting: { en: "Formatting", zh: "文字格式" },
    Single: { en: "With text", zh: "带文字" },
  },
  demo: {
    en: {
      formatting: "Formatting",
      bold: "Bold",
      italic: "Italic",
      underline: "Underline",
      star: "Star",
    },
    zh: { formatting: "文字格式", bold: "加粗", italic: "斜体", underline: "下划线", star: "收藏" },
  },
});
