import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "switch",
  name: "Switch",
  keywords: ["开关"],
  group: "forms",
  primitive: "switch",
  description: {
    en: "A setting that applies at once, with no save button.",
    zh: "点了就生效的设置，不需要保存按钮。",
  },
  usage: `import { Switch } from "@my-design/ui/switch";

<Field orientation="horizontal">
  <FieldLabel>Reading mode</FieldLabel>
  <Switch checked={reading()} onCheckedChange={setReading} />
</Field>`,
  props: [
    { name: "checked", type: "boolean", text: { en: "Whether it is on.", zh: "是否打开。" } },
    {
      name: "onCheckedChange",
      type: "(checked: boolean) => void",
      text: { en: "Runs when it is turned on or off.", zh: "打开或关闭时执行。" },
    },
  ],
  examples: {
    SettingsRow: { en: "In a settings row", zh: "设置行" },
    Disabled: { en: "Disabled", zh: "禁用" },
  },
  demo: {
    en: {
      reading: "Reading mode",
      readingHint: "Larger text and looser lines.",
      sync: "Sync",
      syncHint: "Sign in to turn it on.",
    },
    zh: {
      reading: "阅读模式",
      readingHint: "字更大，行距更宽。",
      sync: "同步",
      syncHint: "登录后才能打开。",
    },
  },
});
