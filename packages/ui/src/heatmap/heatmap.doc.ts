import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "heatmap",
  name: "Heatmap",
  keywords: ["热力图", "贡献图"],
  group: "display",
  primitive: null,
  description: {
    en: "One square per day. The darker it is, the more happened.",
    zh: "一天一格，颜色越深，当天越多。",
  },
  usage: `import { Heatmap } from "@my-design/ui/heatmap";

<Heatmap
  label="Notes written this year"
  days={[{ date: "2026-09-12", value: 3 }]}
  locale="en"
/>`,
  props: [
    {
      name: "label",
      type: "string",
      text: { en: "What is counted, for screen readers.", zh: "统计的是什么，供读屏软件使用。" },
    },
    {
      name: "days",
      type: "{ date: string; value: number }[]",
      text: { en: "ISO dates and counts, in order.", zh: "按顺序排列的 ISO 日期和数量。" },
    },
    {
      name: "locale",
      type: "string",
      text: { en: "The language of the dates.", zh: "日期使用的语言。" },
    },
  ],
  examples: { HalfYear: { en: "Half a year", zh: "半年" } },
  demo: { en: { label: "Notes written in half a year" }, zh: { label: "半年里写的笔记" } },
});
