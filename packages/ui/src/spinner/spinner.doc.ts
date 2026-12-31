import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "spinner",
  name: "Spinner",
  keywords: ["加载", "loading"],
  group: "feedback",
  primitive: null,
  description: {
    en: "Shows that a short wait has started. Always beside words that say what for.",
    zh: "表示正在等待，旁边一定要写在等什么。",
  },
  usage: `import { Spinner } from "@my-design/ui/spinner";

<Button disabled>
  <Spinner />
  Saving
</Button>`,
  props: [],
  examples: {
    BesideText: { en: "Beside text", zh: "文字旁" },
    InButton: { en: "In a button", zh: "按钮里" },
  },
  demo: {
    en: { loading: "Loading notes", saving: "Saving" },
    zh: { loading: "正在加载笔记", saving: "正在保存" },
  },
});
