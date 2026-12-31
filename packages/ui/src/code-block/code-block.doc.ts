import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "code-block",
  name: "Code Block",
  keywords: ["代码块", "代码"],
  group: "display",
  primitive: null,
  description: {
    en: "Code with a title and a copy button. Lines can be highlighted.",
    zh: "带标题和复制按钮的代码，可以高亮几行。",
  },
  usage: `import { CodeBlock } from "@my-design/ui/code-block";

<CodeBlock
  title="theme.css"
  code={source}
  highlightLines={[2]}
  labels={{ copy: "Copy", copied: "Copied", copyFailed: "Could not copy" }}
/>`,
  props: [
    {
      name: "title",
      type: "string",
      text: { en: "A file name or a short description.", zh: "文件名或简短说明。" },
    },
    {
      name: "code",
      type: "string",
      text: { en: "The code to show and copy.", zh: "要显示和复制的代码。" },
    },
    {
      name: "highlightLines",
      type: "number[]",
      default: "[]",
      text: { en: "Line numbers to highlight, counted from 1.", zh: "要高亮的行号，从 1 开始。" },
    },
    {
      name: "labels",
      type: "{ copy, copied, copyFailed: string }",
      text: { en: "Names and messages of the copy button.", zh: "复制按钮的名称和提示。" },
    },
  ],
  examples: {
    Basic: { en: "Basic", zh: "基本" },
    Highlighted: { en: "Highlighted lines", zh: "高亮行" },
  },
  demo: {
    en: {
      terminal: "Terminal",
      labels: {
        copy: "Copy",
        copied: "Copied",
        copyFailed: "Could not copy. Select the code and copy it by hand.",
      },
    },
    zh: {
      terminal: "终端",
      labels: { copy: "复制", copied: "已复制", copyFailed: "复制失败，请选中代码手动复制。" },
    },
  },
});
