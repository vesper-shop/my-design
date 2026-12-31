import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "scroll-area",
  name: "Scroll Area",
  keywords: ["滚动区域"],
  group: "display",
  primitive: "scroll-area",
  description: {
    en: "A fixed area that scrolls. It has no bar: an edge fades while there is more behind it. It can follow new content.",
    zh: "固定大小的滚动区域。不显示滚动条，边缘淡出表示还有内容。可以跟随新内容。",
  },
  usage: `import { ScrollArea } from "@my-design/ui/scroll-area";

<ScrollArea label="Changes" style={{ height: "10rem" }}>
  …
</ScrollArea>`,
  props: [
    {
      name: "label",
      type: "string",
      text: { en: "Names the area for screen readers.", zh: "读屏软件读出的区域名称。" },
    },
    {
      name: "stickToEnd",
      type: "boolean",
      default: "false",
      text: {
        en: "Keeps the end in view while content grows, until the reader scrolls up.",
        zh: "内容变多时停在底部，往上翻就停住。",
      },
    },
  ],
  examples: { List: { en: "A long list", zh: "长列表" } },
  demo: {
    en: {
      label: "Changes",
      items: [
        "Added a search for components",
        "Removed gradients and inner shadows",
        "Split the styles by component",
        "Added a slider",
        "Added a number input",
        "Moved the stickers here",
        "Changed the framework to Solid",
      ],
    },
    zh: {
      label: "更新记录",
      items: [
        "加了组件搜索",
        "去掉渐变和内阴影",
        "样式按组件拆开",
        "加了滑块",
        "加了数字输入框",
        "贴纸搬到这里",
        "框架换成 Solid",
      ],
    },
  },
});
