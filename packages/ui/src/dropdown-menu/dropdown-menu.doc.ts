import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "dropdown-menu",
  name: "Dropdown Menu",
  keywords: ["菜单", "下拉菜单"],
  group: "actions",
  primitive: "menu",
  description: {
    en: "A list of actions or settings that opens from a button.",
    zh: "从按钮打开的操作或设置列表。",
  },
  usage: `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@my-design/ui/dropdown-menu";

<DropdownMenu onAction={run}>
  <DropdownMenuTrigger render={(props) => <Button variant="outline" {...props} />}>Actions</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem value="rename">Rename</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem value="delete" destructive>
      Delete
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
  props: [
    {
      name: "DropdownMenu.onAction",
      type: "(value: string) => unknown",
      text: {
        en: "Runs with the value of the chosen item.",
        zh: "选中一项后执行，参数是那一项的 value。",
      },
    },
    {
      name: "DropdownMenuContent.side",
      type: '"top" | "bottom" | "left" | "right" | "start" | "end"',
      default: '"bottom"',
      text: {
        en: "The side it opens on. It flips when there is no room.",
        zh: "打开的方向，放不下时会翻到另一侧。",
      },
    },
    {
      name: "DropdownMenuItem.destructive",
      type: "boolean",
      default: "false",
      text: { en: "Marks an action that deletes something.", zh: "标记会删除内容的操作。" },
    },
    {
      name: "DropdownMenuItem.shortcut",
      type: "string",
      text: {
        en: "The keys that run the item, such as mod+d.",
        zh: "对应的快捷键，写法如 mod+d。",
      },
    },
  ],
  examples: {
    Actions: { en: "Actions", zh: "操作" },
    Choices: { en: "Checkboxes and choices", zh: "勾选与单选" },
  },
  demo: {
    en: {
      trigger: "Actions",
      rename: "Rename",
      duplicate: "Duplicate",
      move: "Move to",
      archive: "Archive",
      drafts: "Drafts",
      delete: "Delete",
      view: "View",
      hidden: "Hidden files",
      extensions: "File extensions",
      sort: "Sort by",
      name: "Name",
      date: "Date edited",
    },
    zh: {
      trigger: "操作",
      rename: "重命名",
      duplicate: "创建副本",
      move: "移动到",
      archive: "归档",
      drafts: "草稿",
      delete: "删除",
      view: "显示",
      hidden: "隐藏文件",
      extensions: "文件扩展名",
      sort: "排序",
      name: "名称",
      date: "修改日期",
    },
  },
});
