import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "combobox",
  name: "Combobox",
  keywords: [
    "可搜索下拉框",
    "自动完成",
    "多选",
    "标签输入",
    "autocomplete",
    "multiselect",
    "tag input",
  ],
  group: "forms",
  primitive: "combobox",
  description: {
    en: "A select you can type in. With chips it takes several values, and new ones can be added.",
    zh: "可以打字筛选的下拉框。用标签形式可以选多项，也可以新建。",
  },
  usage: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@my-design/ui/combobox";

<Combobox>
  <ComboboxInput aria-label="City" triggerLabel="Show cities" />
  <ComboboxContent>
    <ComboboxEmpty>No city found.</ComboboxEmpty>
    <ComboboxList>
      <ComboboxItem value="ningbo">Ningbo</ComboboxItem>
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
  props: [
    {
      name: "Combobox.multiple",
      type: "boolean",
      default: "false",
      text: {
        en: "Takes several values. Use it with ComboboxChips.",
        zh: "可以选多项，配合 ComboboxChips 使用。",
      },
    },
    {
      name: "ComboboxInput.triggerLabel",
      type: "string",
      text: { en: "Name of the button that opens the list.", zh: "展开按钮的名称。" },
    },
    {
      name: "ComboboxChips.removeLabel",
      type: "(label: string) => string",
      text: { en: "Name of the button on each chip.", zh: "每个标签上移除按钮的名称。" },
    },
    {
      name: "ComboboxCreate.onCreate",
      type: "(query: string) => unknown",
      text: {
        en: "Offers to add a value that is not in the list.",
        zh: "列表里没有时，可以新建。",
      },
    },
    {
      name: "announcement",
      type: "(change) => string | null",
      text: {
        en: "What screen readers hear when the list narrows or a chip goes. The words are English unless you pass your own.",
        zh: "读屏软件播报的内容，筛选列表或移除标签时读出。不传时是英文。",
      },
    },
  ],
  examples: {
    Single: { en: "One value", zh: "单选" },
    Chips: { en: "Several values", zh: "多选与新建" },
  },
  demo: {
    en: {
      results: "Results:",
      removed: "Removed",
      city: "City",
      placeholder: "Search cities",
      open: "Show cities",
      empty: "No city found.",
      cities: [
        ["ningbo", "Ningbo"],
        ["hangzhou", "Hangzhou"],
        ["shanghai", "Shanghai"],
        ["suzhou", "Suzhou"],
      ],
      tags: "Tags",
      add: "Add a tag",
      remove: "Remove",
      create: "Create",
      initial: ["design", "notes", "photos"],
    },
    zh: {
      results: "结果数：",
      removed: "已移除",
      city: "城市",
      placeholder: "搜索城市",
      open: "展开城市",
      empty: "没有找到城市。",
      cities: [
        ["ningbo", "宁波"],
        ["hangzhou", "杭州"],
        ["shanghai", "上海"],
        ["suzhou", "苏州"],
      ],
      tags: "标签",
      add: "添加标签",
      remove: "移除",
      create: "新建",
      initial: ["设计", "笔记", "照片"],
    },
  },
});
