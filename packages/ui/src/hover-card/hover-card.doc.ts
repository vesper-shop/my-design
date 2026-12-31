import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "hover-card",
  name: "Hover Card",
  keywords: ["悬停卡片", "预览", "preview"],
  group: "feedback",
  primitive: "hover-card",
  description: {
    en: "A preview of what a link points to. Touch screens open the link instead.",
    zh: "链接内容的预览。触屏上会直接打开链接。",
  },
  usage: `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@my-design/ui/hover-card";

<HoverCard>
  <HoverCardTrigger href="/notes/type">Notes on type</HoverCardTrigger>
  <HoverCardContent>Twelve notes, last changed on Sunday.</HoverCardContent>
</HoverCard>`,
  props: [
    {
      name: "HoverCardTrigger.href",
      type: "string",
      text: {
        en: "Where the link goes. The preview shows nothing that is not there.",
        zh: "链接的去处。预览里的内容在那里都能找到。",
      },
    },
  ],
  examples: { Link: { en: "On a link", zh: "用在链接上" } },
  demo: {
    en: {
      before: "More in",
      link: "Notes on type",
      title: "Notes on type",
      text: "Twelve notes on fonts, line length and spacing.",
      meta: "Changed on 28 December",
    },
    zh: {
      before: "更多内容见",
      link: "排版笔记",
      title: "排版笔记",
      text: "十二篇，关于字体、行长和间距。",
      meta: "12 月 28 日更新",
    },
  },
});
