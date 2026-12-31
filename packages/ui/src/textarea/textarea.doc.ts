import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "textarea",
  name: "Textarea",
  keywords: ["多行输入框", "文本框"],
  group: "forms",
  primitive: "textarea",
  description: { en: "Several lines of text.", zh: "填写多行文字。" },
  usage: `import { Textarea } from "@my-design/ui/textarea";

<Textarea autoResize rows={2} aria-label="Note" />`,
  props: [
    {
      name: "autoResize",
      type: "boolean",
      default: "false",
      text: {
        en: "Grows and shrinks with the text, up to max-height.",
        zh: "高度随内容变化，最高到 max-height。",
      },
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      text: { en: "Runs with the text after each change.", zh: "每次修改后执行，参数是当前文字。" },
    },
  ],
  examples: {
    Fixed: { en: "Fixed height", zh: "固定高度" },
    Growing: { en: "Grows with the text", zh: "随内容变高" },
  },
  demo: {
    en: {
      label: "Note",
      placeholder: "Write something",
      text: "Read the release notes first.\nThen update the lockfile.",
    },
    zh: { label: "笔记", placeholder: "写点什么", text: "先看发布说明，\n再更新锁文件。" },
  },
});
