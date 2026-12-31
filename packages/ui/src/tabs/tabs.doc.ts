import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "tabs",
  name: "Tabs",
  keywords: ["标签页", "选项卡"],
  group: "navigation",
  primitive: "tabs",
  description: { en: "Switches between parts of one page.", zh: "在同一页的几个部分之间切换。" },
  usage: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@my-design/ui/tabs";

<Tabs defaultValue="preview">
  <TabsList aria-label="View">
    <TabsTrigger value="preview">Preview</TabsTrigger>
    <TabsTrigger value="code">Code</TabsTrigger>
  </TabsList>
  <TabsContent value="preview">…</TabsContent>
  <TabsContent value="code">…</TabsContent>
</Tabs>`,
  props: [
    { name: "Tabs.value", type: "string", text: { en: "The open tab.", zh: "当前打开的标签。" } },
    {
      name: "Tabs.onValueChange",
      type: "(value: string) => void",
      text: { en: "Runs when another tab opens.", zh: "换到其他标签时执行。" },
    },
    {
      name: "TabsTrigger.disabled",
      type: "boolean",
      default: "false",
      text: { en: "Keeps the tab visible but not available.", zh: "标签仍然显示，但不能打开。" },
    },
  ],
  examples: { Basic: { en: "Basic", zh: "基本" } },
  demo: {
    en: {
      label: "Note",
      preview: "Preview",
      previewText: "Line height depends on the typeface, its size and the line length.",
      history: "History",
      historyText: "Edited 3 times, last on September 12.",
      comments: "Comments",
    },
    zh: {
      label: "笔记",
      preview: "预览",
      previewText: "行高由字体、字号和行宽决定。",
      history: "历史",
      historyText: "改过 3 次，最近一次是 9 月 12 日。",
      comments: "评论",
    },
  },
});
