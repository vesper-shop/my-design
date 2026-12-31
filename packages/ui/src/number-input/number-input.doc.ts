import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "number-input",
  name: "Number Input",
  keywords: ["数字输入框", "步进器", "stepper"],
  group: "forms",
  primitive: "number-input",
  description: {
    en: "A number to type or step. Hold a button to keep stepping, or hold Shift for larger steps.",
    zh: "可以直接输入，也可以用按钮加减的数字。按住按钮会连续增减，按住 Shift 步长更大。",
  },
  usage: `import { NumberInput } from "@my-design/ui/number-input";

<NumberInput
  aria-label="Copies"
  defaultValue={2}
  min={1}
  max={8}
  decreaseLabel="Decrease"
  increaseLabel="Increase"
/>`,
  props: [
    {
      name: "value",
      type: "number | null",
      text: { en: "The number, or null when empty.", zh: "当前数字，留空时是 null。" },
    },
    {
      name: "onValueChange",
      type: "(value: number | null, details) => void",
      text: { en: "Runs when the number changes.", zh: "数字变化时执行。" },
    },
    {
      name: "min, max, step",
      type: "number",
      text: { en: "The limits and the size of one step.", zh: "上下限和每一步的大小。" },
    },
    {
      name: "decreaseLabel, increaseLabel",
      type: "string",
      text: { en: "Names of the two buttons.", zh: "两个按钮的名称。" },
    },
  ],
  examples: {
    Bounds: { en: "With limits", zh: "有上下限" },
    Disabled: { en: "Disabled", zh: "禁用" },
  },
  demo: {
    en: { copies: "Copies", hint: "1 to 8 per order.", decrease: "Decrease", increase: "Increase" },
    zh: { copies: "份数", hint: "每单 1 到 8 份。", decrease: "减少", increase: "增加" },
  },
});
