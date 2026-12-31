import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "toast",
  name: "Toast",
  keywords: ["通知", "提示", "notification"],
  group: "feedback",
  primitive: "toast",
  description: {
    en: "Reports the result of an action, then leaves. Point at the stack to spread it out.",
    zh: "告诉用户操作的结果，稍后自动消失。指向叠起的通知可以展开。",
  },
  usage: `import { toast, Toaster } from "@my-design/ui/toast";

// Once, near the root of the app.
<Toaster label="Notifications" closeLabel="Close" />;

toast.success("Note archived", {
  action: { label: "Undo", onAction: restore },
});`,
  props: [
    {
      name: "toast()",
      type: "(title: string, options?) => string",
      text: {
        en: "Shows a toast. toast.success, .warning, .error and .loading add an icon.",
        zh: "显示一条通知。toast.success、.warning、.error 和 .loading 会带图标。",
      },
    },
    {
      name: "options.description",
      type: "string",
      text: { en: "A second line of text.", zh: "第二行文字。" },
    },
    {
      name: "options.action",
      type: "{ label: string; onAction: () => void }",
      text: { en: "A button, for example to undo.", zh: "一个按钮，比如撤销。" },
    },
    {
      name: "Toaster.label, closeLabel",
      type: "string",
      text: {
        en: "The names of the region and of the close button.",
        zh: "通知区域和关闭按钮的名称。",
      },
    },
  ],
  examples: { Types: { en: "Types", zh: "类型" }, WithUndo: { en: "With undo", zh: "可以撤销" } },
  demo: {
    en: {
      plain: "Plain",
      plainText: "Link copied",
      success: "Success",
      successText: "Note published",
      error: "Error",
      errorText: "Could not publish",
      errorDetail: "Check your connection and try again.",
      archive: "Archive note",
      archived: "Note archived",
      undo: "Undo",
      restored: "Note restored",
    },
    zh: {
      plain: "普通",
      plainText: "链接已复制",
      success: "成功",
      successText: "笔记已发布",
      error: "出错",
      errorText: "发布失败",
      errorDetail: "请检查网络后重试。",
      archive: "归档笔记",
      archived: "笔记已归档",
      undo: "撤销",
      restored: "笔记已恢复",
    },
  },
});
