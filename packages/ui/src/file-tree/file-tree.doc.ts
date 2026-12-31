import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "file-tree",
  name: "File Tree",
  keywords: ["文件树", "目录"],
  group: "display",
  primitive: "tree",
  description: {
    en: "Folders and files from a list of paths. Arrow keys open and close folders.",
    zh: "由一组路径生成的文件树，方向键可以展开和收起。",
  },
  usage: `import { FileTree } from "@my-design/ui/file-tree";

<FileTree
  aria-label="Project files"
  paths={["src/main.tsx", "package.json"]}
  defaultExpanded={["src"]}
  onAction={open}
/>`,
  props: [
    {
      name: "paths",
      type: "string[]",
      text: {
        en: "File paths. One that ends in a slash is an empty folder.",
        zh: "文件路径，以斜杠结尾的是空文件夹。",
      },
    },
    {
      name: "defaultValue",
      type: "string | null",
      text: { en: "The file selected at first.", zh: "一开始选中的文件。" },
    },
    {
      name: "defaultExpanded",
      type: "string[]",
      text: { en: "Folders open at first.", zh: "一开始展开的文件夹。" },
    },
    {
      name: "onAction",
      type: "(value: string) => unknown",
      text: { en: "Runs when a file is opened.", zh: "打开文件时执行。" },
    },
    {
      name: "announcement",
      type: "(change) => string | null",
      text: {
        en: "What screen readers hear when a folder opens or closes. The words are English unless you pass your own.",
        zh: "读屏软件播报的内容，展开或收起文件夹时读出。不传时是英文。",
      },
    },
  ],
  examples: { Basic: { en: "Basic", zh: "基本" } },
  demo: {
    en: { expanded: "Expanded", collapsed: "Collapsed", label: "Project files" },
    zh: { expanded: "已展开", collapsed: "已收起", label: "项目文件" },
  },
});
