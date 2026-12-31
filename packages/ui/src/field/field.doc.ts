import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "field",
  name: "Field",
  keywords: ["表单项", "标签", "label", "form"],
  group: "forms",
  primitive: "field",
  description: {
    en: "Joins a label, a control, a hint and an error, and connects them for screen readers.",
    zh: "把标签、控件、说明和错误放在一起，并为读屏软件关联好。",
  },
  usage: `import { Field, FieldDescription, FieldError, FieldLabel } from "@my-design/ui/field";

<Field name="email">
  <FieldLabel>Email</FieldLabel>
  <Input type="email" required />
  <FieldDescription>Used to sign in.</FieldDescription>
  <FieldError match="valueMissing">Enter your email.</FieldError>
</Field>`,
  props: [
    {
      name: "Field.orientation",
      type: '"vertical" | "horizontal"',
      default: '"vertical"',
      text: { en: "Label above the control, or beside it.", zh: "标签在控件上方，或在同一行。" },
    },
    {
      name: "Field.invalid",
      type: "boolean",
      text: { en: "Shows an error found by your own code.", zh: "显示由自己的代码判断出的错误。" },
    },
    {
      name: "Field.name",
      type: "string",
      text: { en: "The control's name in the form.", zh: "控件在表单里的名字。" },
    },
    {
      name: "FieldError.match",
      type: "keyof ValidityState | true",
      text: {
        en: "Which failed check shows this message. true follows invalid.",
        zh: "哪种校验失败时显示这句话，true 表示跟随 invalid。",
      },
    },
  ],
  examples: {
    HintAndError: { en: "Hint and error", zh: "说明与错误" },
    BesideCheckbox: { en: "Beside a checkbox", zh: "和复选框同行" },
    Group: { en: "A group of fields", zh: "一组字段" },
  },
  demo: {
    en: {
      collection: "Collection name",
      hint: "Shown in the sidebar.",
      email: "Email",
      invalid: "Enter an address like you@example.com.",
      notify: "Email me about replies",
      notifyHint: "At most one a day.",
      address: "Site",
      name: "Name",
      url: "Address",
    },
    zh: {
      collection: "收藏夹名称",
      hint: "显示在侧栏。",
      email: "邮箱",
      invalid: "请按 you@example.com 的格式填写。",
      notify: "有回复时发邮件",
      notifyHint: "每天最多一封。",
      address: "站点",
      name: "名称",
      url: "网址",
    },
  },
});
