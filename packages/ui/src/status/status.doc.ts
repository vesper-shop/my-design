import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "status",
  name: "Status",
  keywords: ["状态"],
  group: "feedback",
  primitive: null,
  description: {
    en: "One line on how something went. Only the icon has a color.",
    zh: "用一行文字说明结果，只有图标带颜色。",
  },
  usage: `import { Status } from "@my-design/ui/status";

<Status tone="success">Changes saved</Status>`,
  props: [
    {
      name: "tone",
      type: '"info" | "success" | "warning" | "error"',
      text: { en: "Chooses the icon and its color.", zh: "决定图标和颜色。" },
    },
  ],
  examples: { Tones: { en: "Tones", zh: "四种状态" } },
  demo: {
    en: {
      info: "Editing offline",
      success: "Changes saved",
      warning: "2 links need checking",
      error: "Upload failed, the file is over 10 MB",
    },
    zh: {
      info: "正在离线编辑",
      success: "改动已保存",
      warning: "还有 2 个链接要检查",
      error: "上传失败，文件超过 10 MB",
    },
  },
});
