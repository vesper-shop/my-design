import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "alert",
  name: "Alert",
  keywords: ["提示", "警告", "banner", "callout"],
  group: "feedback",
  primitive: null,
  description: {
    en: "A message that stays on the page until its cause is gone.",
    zh: "留在页面上的提示，问题解决后才消失。",
  },
  usage: `import { Alert, AlertDescription, AlertTitle } from "@my-design/ui/alert";

<Alert tone="warning">
  <AlertTitle>Storage is almost full</AlertTitle>
  <AlertDescription>9.4 of 10 GB used.</AlertDescription>
</Alert>`,
  props: [
    {
      name: "tone",
      type: '"info" | "success" | "warning" | "error"',
      default: '"info"',
      text: {
        en: "Sets the icon and the color. Errors are announced right away.",
        zh: "决定图标和颜色，出错时会立即播报。",
      },
    },
  ],
  examples: { Tones: { en: "Tones", zh: "四种状态" } },
  demo: {
    en: {
      info: "You are viewing version 3",
      infoText: "Newer edits are not shown here.",
      success: "Backup finished",
      successText: "128 files were saved.",
      warning: "Storage is almost full",
      warningText: "9.4 of 10 GB used.",
      error: "Could not sync",
      errorText: "The server did not respond. Your changes are kept on this device.",
    },
    zh: {
      info: "正在查看第 3 版",
      infoText: "之后的修改不会显示在这里。",
      success: "备份完成",
      successText: "已保存 128 个文件。",
      warning: "存储空间快满了",
      warningText: "10 GB 已用 9.4 GB。",
      error: "同步失败",
      errorText: "服务器没有响应，改动保留在本机。",
    },
  },
});
