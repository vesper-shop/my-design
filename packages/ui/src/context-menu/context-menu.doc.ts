import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "context-menu",
  name: "Context Menu",
  keywords: ["右键菜单"],
  group: "actions",
  primitive: "menu",
  description: {
    en: "A menu for the thing under the pointer. Every action in it also needs a visible way in.",
    zh: "针对所点内容的右键菜单。里面的每个操作，界面上也要有看得见的入口。",
  },
  usage: `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@my-design/ui/context-menu";

<ContextMenu onAction={run}>
  <ContextMenuTrigger tabindex={0}>notes.md</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem value="open">Open</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
  props: [
    {
      name: "ContextMenu.onAction",
      type: "(value: string) => unknown",
      text: {
        en: "Runs with the value of the chosen item.",
        zh: "选中一项后执行，参数是那一项的 value。",
      },
    },
    {
      name: "ContextMenuTrigger.tabindex",
      type: "number",
      text: {
        en: "Set it to 0 so Shift+F10 opens the menu from the keyboard.",
        zh: "设为 0，键盘按 Shift+F10 也能打开。",
      },
    },
    {
      name: "ContextMenuTrigger.disabled",
      type: "boolean",
      default: "false",
      text: { en: "Leaves the browser's own menu in place.", zh: "改用浏览器自带的菜单。" },
    },
  ],
  examples: { OnFile: { en: "On a file", zh: "文件上的菜单" } },
  demo: {
    en: { hint: "Right-click or long-press", open: "Open", copy: "Copy link", delete: "Delete" },
    zh: { hint: "右键或长按", open: "打开", copy: "复制链接", delete: "删除" },
  },
});
