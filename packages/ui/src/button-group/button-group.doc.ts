import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "button-group",
  name: "Button Group",
  keywords: ["按钮组"],
  group: "actions",
  primitive: null,
  description: {
    en: "Buttons for one object, joined into one shape.",
    zh: "对同一个对象的几个操作，连成一条。",
  },
  usage: `import { Button } from "@my-design/ui/button";
import { ButtonGroup } from "@my-design/ui/button-group";

<ButtonGroup aria-label="History">
  <Button variant="outline">Undo</Button>
  <Button variant="outline">Redo</Button>
</ButtonGroup>`,
  props: [
    {
      name: "aria-label",
      type: "string",
      text: { en: "Names the group for screen readers.", zh: "读屏软件读出的组名。" },
    },
  ],
  examples: {
    Joined: { en: "Joined", zh: "连在一起" },
    WithMenu: { en: "With a menu", zh: "带菜单" },
  },
  demo: {
    en: {
      label: "History",
      undo: "Undo",
      redo: "Redo",
      publish: "Publish",
      more: "More ways to publish",
      schedule: "Schedule",
      draft: "Save as draft",
    },
    zh: {
      label: "历史",
      undo: "撤销",
      redo: "重做",
      publish: "发布",
      more: "其他发布方式",
      schedule: "定时发布",
      draft: "存为草稿",
    },
  },
});
