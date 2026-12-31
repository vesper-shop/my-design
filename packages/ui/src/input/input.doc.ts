import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "input",
  name: "Input",
  keywords: ["输入框", "搜索框", "text field", "search"],
  group: "forms",
  primitive: "input",
  description: {
    en: "One line of text. Put it in a Field so it has a label.",
    zh: "填写一行文字。放在 Field 里，标签才会对应。",
  },
  usage: `import { Input, InputClear, InputGroup } from "@my-design/ui/input";

<InputGroup>
  <Search aria-hidden="true" />
  <Input type="search" aria-label="Search notes" />
  <InputClear label="Clear" />
</InputGroup>`,
  props: [
    {
      name: "Input.onValueChange",
      type: "(value: string) => void",
      text: { en: "Runs with the text after each change.", zh: "每次修改后执行，参数是当前文字。" },
    },
    {
      name: "InputClear.label",
      type: "string",
      text: {
        en: "The name of the clear button. It appears once there is text.",
        zh: "清空按钮的名称，有内容时才出现。",
      },
    },
  ],
  examples: { States: { en: "States", zh: "状态" }, SearchInput: { en: "Search", zh: "搜索" } },
  demo: {
    en: {
      label: "Note title",
      placeholder: "Untitled",
      disabled: "Locked by the author",
      search: "Search notes",
      query: "line height",
      clear: "Clear",
    },
    zh: {
      label: "笔记标题",
      placeholder: "未命名",
      disabled: "作者已锁定",
      search: "搜索笔记",
      query: "行高",
      clear: "清空",
    },
  },
});
