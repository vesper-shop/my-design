import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "separator",
  name: "Separator",
  keywords: ["分隔线", "分割线", "divider"],
  group: "display",
  primitive: "separator",
  description: {
    en: "A line between groups. Try spacing first.",
    zh: "两组内容之间的线，先试试只用间距。",
  },
  usage: `import { Separator } from "@my-design/ui/separator";

<Separator orientation="vertical" />`,
  props: [
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      default: '"horizontal"',
      text: { en: "The direction of the line.", zh: "线的方向。" },
    },
  ],
  examples: {
    Horizontal: { en: "Horizontal", zh: "水平" },
    Vertical: { en: "Vertical", zh: "垂直" },
  },
  demo: {
    en: {
      first: "Edited today",
      second: "Created in June",
      words: "1,204 words",
      minutes: "4 minutes",
    },
    zh: { first: "今天修改", second: "6 月创建", words: "1204 字", minutes: "4 分钟" },
  },
});
