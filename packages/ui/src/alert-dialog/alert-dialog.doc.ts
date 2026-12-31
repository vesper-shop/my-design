import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "alert-dialog",
  name: "Alert Dialog",
  keywords: ["确认弹窗", "删除确认", "confirm"],
  group: "feedback",
  primitive: "alert-dialog",
  description: {
    en: "Asks before something is deleted. Only its buttons close it.",
    zh: "删除之前先问一次，只能用按钮关闭。",
  },
  usage: `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@my-design/ui/alert-dialog";

<AlertDialog>
  <AlertDialogTrigger render={(props) => <Button variant="destructive" {...props} />}>Delete</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Delete this note?</AlertDialogTitle>
    <AlertDialogFooter>
      <AlertDialogCancel>Keep</AlertDialogCancel>
      <AlertDialogAction onClick={remove}>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  props: [
    {
      name: "AlertDialog.open",
      type: "boolean",
      text: { en: "Whether it is open.", zh: "是否打开。" },
    },
    {
      name: "AlertDialog.onOpenChange",
      type: "(open: boolean) => void",
      text: { en: "Runs when it opens or closes.", zh: "打开或关闭时执行。" },
    },
    {
      name: "AlertDialogAction.onClick",
      type: "(event) => unknown",
      text: { en: "Runs the action, then closes the dialog.", zh: "执行操作，然后关闭。" },
    },
  ],
  examples: { BeforeDeleting: { en: "Before deleting", zh: "删除前确认" } },
  demo: {
    en: {
      trigger: "Delete note",
      title: "Delete “Line height”?",
      text: "The note and its 2 images are removed from every device.",
      keep: "Keep",
      delete: "Delete",
      deleted: "Note deleted",
    },
    zh: {
      trigger: "删除笔记",
      title: "删除“行高”？",
      text: "笔记和其中 2 张图片会从所有设备上移除。",
      keep: "保留",
      delete: "删除",
      deleted: "笔记已删除",
    },
  },
});
