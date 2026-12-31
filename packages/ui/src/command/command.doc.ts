import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "command",
  name: "Command",
  keywords: ["搜索", "命令面板", "search", "palette"],
  group: "actions",
  primitive: "command",
  description: {
    en: "Type to find a page or an action, then run it with Enter.",
    zh: "输入文字找到页面或操作，按回车执行。",
  },
  usage: `import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@my-design/ui/command";

<Command onAction={open}>
  <CommandInput placeholder="Search" />
  <CommandEmpty>Nothing found.</CommandEmpty>
  <CommandList>
    <CommandGroup heading="Pages">
      <CommandItem value="color">Color</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
  props: [
    {
      name: "Command.onAction",
      type: "(value: string) => unknown",
      text: {
        en: "Runs with the value of the chosen item.",
        zh: "选中一项后执行，参数是那一项的 value。",
      },
    },
    {
      name: "Command.filter",
      type: '"fuzzy" | "contains" | "startsWith" | function',
      default: '"fuzzy"',
      text: { en: "How typing narrows the list.", zh: "输入时怎样筛选。" },
    },
    {
      name: "CommandGroup.heading",
      type: "string",
      text: { en: "The name of the group.", zh: "分组名称。" },
    },
    {
      name: "CommandItem.keywords",
      type: "string[]",
      text: { en: "More words that find the item.", zh: "也能搜到这一项的其他词。" },
    },
    {
      name: "announcement",
      type: "(change) => string | null",
      text: {
        en: "What screen readers hear when the list narrows. The words are English unless you pass your own.",
        zh: "读屏软件播报的内容，筛选列表时读出。不传时是英文。",
      },
    },
  ],
  examples: {
    Inline: { en: "Inline", zh: "直接显示" },
    InDialog: { en: "In a dialog", zh: "放在弹窗里" },
  },
  demo: {
    en: {
      results: "Results:",
      placeholder: "Search pages and actions",
      empty: "Nothing found.",
      pages: "Pages",
      color: "Color",
      typography: "Typography",
      motion: "Motion",
      actions: "Actions",
      create: "New note",
      export: "Export as Markdown",
      open: "Open search",
      title: "Search",
      close: "Close",
    },
    zh: {
      results: "结果数：",
      placeholder: "搜索页面和操作",
      empty: "没有找到。",
      pages: "页面",
      color: "颜色",
      typography: "字体",
      motion: "动效",
      actions: "操作",
      create: "新建笔记",
      export: "导出为 Markdown",
      open: "打开搜索",
      title: "搜索",
      close: "关闭",
    },
  },
});
