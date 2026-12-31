import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "skeleton",
  name: "Skeleton",
  keywords: ["骨架屏", "占位", "loading", "placeholder"],
  group: "feedback",
  primitive: null,
  description: {
    en: "Holds the place of content whose shape is known.",
    zh: "内容形状已知时，先占住位置。",
  },
  usage: `import { Skeleton } from "@my-design/ui/skeleton";

<Skeleton style={{ width: "60%" }} />`,
  props: [
    {
      name: "style",
      type: "CSSProperties",
      text: { en: "Width and height of the block.", zh: "色块的宽高。" },
    },
  ],
  examples: { ListItem: { en: "A list item", zh: "列表项" } },
  demo: { en: { loading: "Loading notes" }, zh: { loading: "正在加载笔记" } },
});
