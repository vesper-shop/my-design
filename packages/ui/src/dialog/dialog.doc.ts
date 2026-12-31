import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "dialog",
  name: "Dialog",
  keywords: ["弹窗", "对话框", "modal"],
  group: "feedback",
  primitive: "dialog",
  description: {
    en: "Asks for something before the page goes on. Escape and a press outside close it.",
    zh: "需要先处理完才能继续的内容。按 Esc 或点外面可以关闭。",
  },
  usage: `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@my-design/ui/dialog";

<Dialog>
  <DialogTrigger render={(props) => <Button variant="outline" {...props} />}>Rename</DialogTrigger>
  <DialogContent closeLabel="Close">
    <DialogHeader>
      <DialogTitle>Rename note</DialogTitle>
    </DialogHeader>
    <Input aria-label="Name" />
    <DialogFooter>
      <DialogClose render={(props) => <Button {...props} />}>Save</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  props: [
    { name: "Dialog.open", type: "boolean", text: { en: "Whether it is open.", zh: "是否打开。" } },
    {
      name: "Dialog.onOpenChange",
      type: "(open: boolean) => void",
      text: { en: "Runs when it opens or closes.", zh: "打开或关闭时执行。" },
    },
    {
      name: "Dialog.presentation",
      type: '"dialog" | "sheet" | "auto"',
      default: '"dialog"',
      text: {
        en: "A sheet slides up from the bottom and can be dragged away. auto uses it on phones.",
        zh: "sheet 从底部滑出，可以拖走。auto 只在手机上这样显示。",
      },
    },
    {
      name: "DialogContent.size",
      type: '"default" | "reading"',
      default: '"default"',
      text: {
        en: "reading sets the width and type of long text.",
        zh: "reading 使用长文的宽度和字号。",
      },
    },
    {
      name: "DialogContent.closeLabel",
      type: "string | null",
      text: {
        en: "The name of the close button. With null there is none, and the dialog places its own DialogClose.",
        zh: "关闭按钮的名称。传 null 就不带关闭按钮，由弹窗自己放 DialogClose。",
      },
    },
  ],
  examples: {
    ShortForm: { en: "A short form", zh: "简短表单" },
    Reading: { en: "Reading", zh: "阅读" },
    Sheet: { en: "Sheet", zh: "底部面板" },
  },
  demo: {
    en: {
      rename: "Rename",
      renameTitle: "Rename note",
      renameHint: "Links to this note keep working.",
      name: "Name",
      value: "Line height",
      save: "Save",
      cancel: "Cancel",
      close: "Close",
      read: "Read note",
      readTitle: "Set line height last",
      readText: [
        "Choose the typeface and size first, then the line length. Line height depends on all three.",
        "Test with a real paragraph. A single line shows the letters, not the space between lines.",
      ],
      sheet: "Open sheet",
      sheetTitle: "Export note",
      sheetText: "The file is saved to your downloads folder.",
      export: "Export",
    },
    zh: {
      rename: "重命名",
      renameTitle: "重命名笔记",
      renameHint: "指向它的链接仍然有效。",
      name: "名称",
      value: "行高",
      save: "保存",
      cancel: "取消",
      close: "关闭",
      read: "阅读笔记",
      readTitle: "行高最后再定",
      readText: [
        "先选字体和字号，再定行宽。行高受这三项影响。",
        "用真实段落来试。只放一行，看得出字形，看不出行距。",
      ],
      sheet: "打开底部面板",
      sheetTitle: "导出笔记",
      sheetText: "文件会存到下载文件夹。",
      export: "导出",
    },
  },
});
