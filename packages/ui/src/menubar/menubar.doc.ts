import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "menubar",
  name: "Menubar",
  keywords: ["菜单栏", "应用菜单"],
  group: "navigation",
  primitive: "menubar",
  description: {
    en: "The menus of an application in one bar. The menus themselves are Dropdown Menus.",
    zh: "把应用的几个菜单放在一条栏里，每个菜单就是 Dropdown Menu。",
  },
  usage: `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@my-design/ui/dropdown-menu";
import { Menubar } from "@my-design/ui/menubar";

<Menubar aria-label="Editor">
  <DropdownMenu>
    <DropdownMenuTrigger>File</DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuItem value="new">New note</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</Menubar>`,
  props: [
    {
      name: "aria-label",
      type: "string",
      text: { en: "Names the bar for screen readers.", zh: "读屏软件读出的菜单栏名称。" },
    },
  ],
  examples: { Editor: { en: "In an editor", zh: "用在编辑器里" } },
  demo: {
    en: {
      label: "Editor",
      file: "File",
      newNote: "New note",
      open: "Open",
      edit: "Edit",
      undo: "Undo",
      redo: "Redo",
    },
    zh: {
      label: "编辑器",
      file: "文件",
      newNote: "新建笔记",
      open: "打开",
      edit: "编辑",
      undo: "撤销",
      redo: "重做",
    },
  },
});
