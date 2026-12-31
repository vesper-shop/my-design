import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "segmented-control",
  name: "Segmented Control",
  keywords: ["分段控件"],
  group: "forms",
  primitive: "segmented-control",
  description: {
    en: "Switches between two to four views or values. The slider moves to the chosen one.",
    zh: "在两到四个视图或取值间切换，滑块会移到选中的一项。",
  },
  usage: `import { SegmentedControl, SegmentedControlItem } from "@my-design/ui/segmented-control";

<SegmentedControl aria-label="View" defaultValue="list">
  <SegmentedControlItem value="list">List</SegmentedControlItem>
  <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
</SegmentedControl>`,
  props: [
    {
      name: "aria-label",
      type: "string",
      text: { en: "What the choice is about.", zh: "这组选项的名称。" },
    },
    {
      name: "value",
      type: "string | null",
      text: { en: "The chosen value.", zh: "当前选中的值。" },
    },
    {
      name: "onValueChange",
      type: "(value: string, details) => void",
      text: { en: "Runs when another item is chosen.", zh: "换选其他项时执行。" },
    },
  ],
  examples: { Text: { en: "Text", zh: "文字" }, Icons: { en: "Icons", zh: "图标" } },
  demo: {
    en: {
      range: "Range",
      day: "Day",
      week: "Week",
      month: "Month",
      view: "View",
      list: "List",
      grid: "Grid",
    },
    zh: {
      range: "范围",
      day: "日",
      week: "周",
      month: "月",
      view: "视图",
      list: "列表",
      grid: "网格",
    },
  },
});
