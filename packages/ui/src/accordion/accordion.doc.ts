import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "accordion",
  name: "Accordion",
  keywords: ["手风琴", "折叠", "faq"],
  group: "display",
  primitive: "accordion",
  description: {
    en: "A list of questions or sections that open in place. Several can be open with multiple.",
    zh: "一组就地展开的问题或章节。加上 multiple 可以同时展开几项。",
  },
  usage: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@my-design/ui/accordion";

<Accordion defaultValue={["shipping"]}>
  <AccordionItem value="shipping">
    <AccordionTrigger>How long does shipping take?</AccordionTrigger>
    <AccordionContent>Five to seven days.</AccordionContent>
  </AccordionItem>
</Accordion>`,
  props: [
    {
      name: "Accordion.multiple",
      type: "boolean",
      default: "false",
      text: { en: "Lets several items stay open.", zh: "可以同时展开几项。" },
    },
    {
      name: "Accordion.defaultValue",
      type: "string[]",
      text: { en: "The items open at the start.", zh: "一开始展开的项。" },
    },
  ],
  examples: { Questions: { en: "Questions", zh: "问答" } },
  demo: {
    en: {
      items: [
        ["save", "Where are my drafts saved?", "In this browser, until you publish them."],
        ["share", "Can others see a draft?", "No. Only published notes have a link."],
        ["export", "Can I export everything?", "Yes, as Markdown files in one archive."],
      ],
    },
    zh: {
      items: [
        ["save", "草稿存在哪里？", "存在这个浏览器里，发布后才会上传。"],
        ["share", "别人能看到草稿吗？", "看不到，只有发布的笔记才有链接。"],
        ["export", "能全部导出吗？", "可以，打包成一份 Markdown 文件。"],
      ],
    },
  },
});
