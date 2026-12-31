import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "checkbox",
  name: "Checkbox",
  keywords: ["复选框", "勾选"],
  group: "forms",
  primitive: "checkbox",
  description: {
    en: "Turns options on one by one, or all at once. It takes effect when the form is submitted.",
    zh: "逐项或全部勾选，提交后生效。",
  },
  usage: `import { Checkbox } from "@my-design/ui/checkbox";

<Field orientation="horizontal">
  <Checkbox name="drafts" />
  <FieldLabel>Include drafts</FieldLabel>
</Field>`,
  props: [
    {
      name: "checked",
      type: 'boolean | "indeterminate"',
      text: {
        en: "Whether it is checked, or indeterminate when only some are.",
        zh: "是否勾选。只选了一部分时传 indeterminate。",
      },
    },
    {
      name: "onCheckedChange",
      type: "(checked: boolean) => void",
      text: { en: "Runs when it is checked or cleared.", zh: "勾选或取消时执行。" },
    },
  ],
  examples: { Basic: { en: "Basic", zh: "基本" }, SelectAll: { en: "Select all", zh: "全选" } },
  demo: {
    en: {
      drafts: "Include drafts",
      locked: "Include locked notes",
      all: "All folders",
      folders: ["Inbox", "Archive", "Reading list"],
    },
    zh: {
      drafts: "包含草稿",
      locked: "包含已锁定的笔记",
      all: "全部文件夹",
      folders: ["收件箱", "归档", "稍后阅读"],
    },
  },
});
