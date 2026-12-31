import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "select",
  name: "Select",
  keywords: ["选择", "下拉框", "dropdown", "picker"],
  group: "forms",
  primitive: "select",
  description: {
    en: "Picks one option from a list. For two to four short options, use a Segmented Control.",
    zh: "从列表里选一项。只有两到四个短选项时用 Segmented Control。",
  },
  usage: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@my-design/ui/select";

<Select defaultValue="week">
  <SelectTrigger aria-label="Period">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="week">This week</SelectItem>
    <SelectItem value="month">This month</SelectItem>
  </SelectContent>
</Select>`,
  props: [
    {
      name: "Select.value",
      type: "string | null",
      text: { en: "The chosen value.", zh: "当前选中的值。" },
    },
    {
      name: "Select.onValueChange",
      type: "(value: string | null) => void",
      text: { en: "Runs when another option is chosen.", zh: "换选其他项时执行。" },
    },
    {
      name: "Select.placeholder",
      type: "string",
      text: { en: "Shown while nothing is chosen.", zh: "没有选中时显示的文字。" },
    },
    {
      name: "SelectItem.disabled",
      type: "boolean",
      default: "false",
      text: { en: "Keeps the option visible but not available.", zh: "选项仍然显示，但不能选。" },
    },
  ],
  examples: {
    Basic: { en: "Basic", zh: "基本" },
    Groups: { en: "Groups", zh: "分组" },
    Disabled: { en: "Disabled", zh: "禁用" },
  },
  demo: {
    en: {
      period: "Period",
      week: "This week",
      month: "This month",
      year: "This year",
      font: "Font",
      choose: "Choose a font",
      sans: "Sans serif",
      serif: "Serif",
    },
    zh: {
      period: "时间范围",
      week: "本周",
      month: "本月",
      year: "今年",
      font: "字体",
      choose: "选择字体",
      sans: "无衬线",
      serif: "衬线",
    },
  },
});
