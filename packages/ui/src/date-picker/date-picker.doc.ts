import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "date-picker",
  name: "Date Picker",
  keywords: ["日期选择"],
  group: "forms",
  primitive: "date-picker",
  description: {
    en: "Type a date or pick it from a calendar.",
    zh: "可以直接输入日期，也可以从日历里选。",
  },
  usage: `import { DatePicker } from "@my-design/ui/date-picker";

<DatePicker
  label="Due date"
  triggerLabel="Open calendar"
  previousLabel="Previous month"
  nextLabel="Next month"
/>`,
  props: [
    { name: "label", type: "string", text: { en: "The name of the field.", zh: "输入框的名称。" } },
    {
      name: "triggerLabel",
      type: "string",
      text: { en: "The name of the button that opens the calendar.", zh: "打开日历的按钮名称。" },
    },
    {
      name: "value",
      type: "string | null",
      text: { en: "An ISO date such as 2026-09-12.", zh: "ISO 日期，如 2026-09-12。" },
    },
    {
      name: "min, max",
      type: "string",
      text: { en: "The first and last day that can be chosen.", zh: "能选的第一天和最后一天。" },
    },
  ],
  examples: {
    Basic: { en: "Basic", zh: "基本" },
    Period: { en: "Within a period", zh: "限定范围" },
  },
  demo: {
    en: {
      label: "Due date",
      open: "Open calendar",
      previous: "Previous month",
      next: "Next month",
    },
    zh: { label: "截止日期", open: "打开日历", previous: "上个月", next: "下个月" },
  },
});
