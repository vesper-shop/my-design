import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "popover",
  name: "Popover",
  keywords: ["弹出层", "气泡"],
  group: "feedback",
  primitive: "popover",
  description: {
    en: "A small panel beside the button that opened it.",
    zh: "在按钮旁边打开的小面板。",
  },
  usage: `import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@my-design/ui/popover";

<Popover>
  <PopoverTrigger render={(props) => <Button variant="outline" {...props} />}>Share</PopoverTrigger>
  <PopoverContent align="start">
    <PopoverHeader>
      <PopoverTitle>Share this note</PopoverTitle>
    </PopoverHeader>
  </PopoverContent>
</Popover>`,
  props: [
    {
      name: "PopoverContent.side",
      type: '"top" | "bottom" | "left" | "right" | "start" | "end"',
      default: '"bottom"',
      text: {
        en: "The side it opens on. It flips when there is no room.",
        zh: "打开的方向，放不下时会翻到另一侧。",
      },
    },
    {
      name: "PopoverContent.align",
      type: '"start" | "center" | "end"',
      default: '"center"',
      text: { en: "How it lines up with the button.", zh: "和按钮怎样对齐。" },
    },
    {
      name: "Popover.onOpenChange",
      type: "(open: boolean) => void",
      text: { en: "Runs when it opens or closes.", zh: "打开或关闭时执行。" },
    },
  ],
  examples: { Basic: { en: "Basic", zh: "基本" } },
  demo: {
    en: {
      trigger: "Share",
      title: "Share this note",
      text: "Anyone with the link can read it.",
      copy: "Copy link",
    },
    zh: { trigger: "分享", title: "分享这篇笔记", text: "拿到链接的人都能看。", copy: "复制链接" },
  },
});
