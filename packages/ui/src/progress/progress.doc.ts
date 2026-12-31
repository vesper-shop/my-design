import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "progress",
  name: "Progress",
  keywords: ["进度条", "进度"],
  group: "feedback",
  primitive: "progress",
  description: {
    en: "How far a task has come. Without a value, it shows that the task is running.",
    zh: "任务完成了多少。不传数值时只表示正在进行。",
  },
  usage: `import { Progress } from "@my-design/ui/progress";

<Progress label="Uploading photos" value={40} />`,
  props: [
    { name: "label", type: "string", text: { en: "What is in progress.", zh: "正在做什么。" } },
    {
      name: "value",
      type: "number | null",
      text: { en: "From 0 to 100, or null while unknown.", zh: "0 到 100，未知时传 null。" },
    },
  ],
  examples: {
    WithValue: { en: "With a value", zh: "有进度" },
    UnknownLength: { en: "Unknown length", zh: "时长未知" },
  },
  demo: {
    en: { upload: "Uploading photos", add: "Add 20%", index: "Building the search index" },
    zh: { upload: "正在上传照片", add: "增加 20%", index: "正在建立搜索索引" },
  },
});
