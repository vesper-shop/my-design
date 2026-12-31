import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "slider",
  name: "Slider",
  keywords: ["滑块", "滑杆", "range"],
  group: "forms",
  primitive: "slider",
  description: {
    en: "Picks a rough value or a range by dragging. Use a number input when the exact value matters.",
    zh: "拖动选一个大概的值或一段范围。需要准确数值时用数字输入框。",
  },
  usage: `import { Slider } from "@my-design/ui/slider";

<Slider label="Text size" defaultValue={16} min={12} max={24} />`,
  props: [
    {
      name: "label",
      type: "string",
      text: {
        en: "What the value is. It is shown above the track.",
        zh: "这个值的名称，显示在轨道上方。",
      },
    },
    {
      name: "thumbLabels",
      type: "string[]",
      text: { en: "The name of each thumb in a range.", zh: "选范围时每个滑块的名称。" },
    },
    {
      name: "value",
      type: "number | number[]",
      text: { en: "The value, or one number per thumb.", zh: "当前值；选范围时每个滑块一个数。" },
    },
    {
      name: "onValueChange",
      type: "(value, details) => void",
      text: { en: "Runs while a thumb moves.", zh: "滑块移动时执行。" },
    },
  ],
  examples: { Single: { en: "One value", zh: "单个值" }, Range: { en: "Range", zh: "范围" } },
  demo: {
    en: { size: "Text size", hours: "Quiet hours", from: "From", to: "To" },
    zh: { size: "字号", hours: "免打扰时段", from: "开始", to: "结束" },
  },
});
