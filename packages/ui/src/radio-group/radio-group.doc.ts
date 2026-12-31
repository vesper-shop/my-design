import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "radio-group",
  name: "Radio Group",
  keywords: ["单选", "单选框"],
  group: "forms",
  primitive: "radio",
  description: {
    en: "Picks one of a few options that need a line of text each.",
    zh: "从几个选项里选一个，每项都需要一行说明。",
  },
  usage: `import { RadioGroup, RadioGroupItem } from "@my-design/ui/radio-group";

<RadioGroup aria-label="Who can read it" defaultValue="friends">
  <label>
    <RadioGroupItem value="friends" />
    Friends
  </label>
</RadioGroup>`,
  props: [
    {
      name: "RadioGroup.value",
      type: "string",
      text: { en: "The chosen option.", zh: "选中的项。" },
    },
    {
      name: "RadioGroupItem.value",
      type: "string",
      text: { en: "The value of this option.", zh: "这一项的值。" },
    },
  ],
  examples: { Options: { en: "Options", zh: "选项" } },
  demo: {
    en: {
      label: "Who can read it",
      options: [
        ["everyone", "Everyone"],
        ["friends", "Friends"],
        ["me", "Only me"],
      ],
    },
    zh: {
      label: "谁可以看",
      options: [
        ["everyone", "所有人"],
        ["friends", "好友"],
        ["me", "只有自己"],
      ],
    },
  },
});
