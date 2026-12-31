import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "calendar",
  name: "Calendar",
  keywords: ["日历"],
  group: "forms",
  primitive: "calendar",
  description: {
    en: "Picks a day or a range. Weeks start on Monday, and arrow keys move between days.",
    zh: "选择一天或一段日期。每周从周一开始，方向键可以移动。",
  },
  usage: `import { Calendar } from "@my-design/ui/calendar";

<Calendar
  value={date()}
  onValueChange={setDate}
  previousLabel="Previous month"
  nextLabel="Next month"
/>`,
  props: [
    {
      name: "mode",
      type: '"single" | "multiple" | "range"',
      default: '"single"',
      text: { en: "How many days can be chosen.", zh: "能选几天。" },
    },
    {
      name: "value",
      type: "string | string[] | null",
      text: {
        en: "ISO dates such as 2026-09-12. A range is a start and an end.",
        zh: "ISO 日期，如 2026-09-12。选一段时传起止两天。",
      },
    },
    {
      name: "onValueChange",
      type: "(value) => void",
      text: { en: "Runs when the choice changes.", zh: "选择变化时执行。" },
    },
    {
      name: "unavailable",
      type: "DateMatchers",
      text: { en: "Days that cannot be chosen.", zh: "不能选的日期。" },
    },
    {
      name: "previousLabel, nextLabel",
      type: "string",
      text: { en: "Names of the month buttons.", zh: "翻月按钮的名称。" },
    },
  ],
  examples: { OneDay: { en: "One day", zh: "单日" }, Range: { en: "A range", zh: "一段日期" } },
  demo: {
    en: { previous: "Previous month", next: "Next month" },
    zh: { previous: "上个月", next: "下个月" },
  },
});
