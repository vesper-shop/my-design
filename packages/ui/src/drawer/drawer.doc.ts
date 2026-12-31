import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "drawer",
  name: "Drawer",
  keywords: ["抽屉", "侧边面板", "sheet", "side panel"],
  group: "feedback",
  primitive: "drawer",
  description: {
    en: "A panel from the edge of the screen. It can be swiped away.",
    zh: "从屏幕边缘滑出的面板，可以滑动关闭。",
  },
  usage: `import { Button } from "@my-design/ui/button";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@my-design/ui/drawer";

<Drawer side="right">
  <DrawerTrigger render={(part) => <Button variant="outline" {...part} />}>Filters</DrawerTrigger>
  <DrawerContent closeLabel="Close">
    <DrawerTitle>Filters</DrawerTitle>
  </DrawerContent>
</Drawer>`,
  props: [
    {
      name: "Drawer.side",
      type: '"top" | "right" | "bottom" | "left"',
      default: '"bottom"',
      text: { en: "The edge it comes from.", zh: "从哪一边滑出。" },
    },
    {
      name: "DrawerContent.closeLabel",
      type: "string",
      text: { en: "Name of the close button.", zh: "关闭按钮的名称。" },
    },
  ],
  examples: {
    Side: { en: "From the side", zh: "从侧边" },
    Bottom: { en: "From the bottom", zh: "从底部" },
  },
  demo: {
    en: {
      filters: "Filters",
      description: "Only notes that match every choice are listed.",
      photos: "With photos",
      drafts: "Drafts",
      apply: "Show notes",
      close: "Close",
      share: "Share",
      shareText: "Anyone with the link can read this note.",
      copy: "Copy link",
    },
    zh: {
      filters: "筛选",
      description: "只列出同时符合每一项的笔记。",
      photos: "带照片",
      drafts: "草稿",
      apply: "查看笔记",
      close: "关闭",
      share: "分享",
      shareText: "有链接的人都能看到这篇笔记。",
      copy: "复制链接",
    },
  },
});
