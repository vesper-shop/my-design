import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "tooltip",
  name: "Tooltip",
  keywords: ["文字提示", "hint"],
  group: "feedback",
  primitive: "tooltip",
  description: {
    en: "Names an icon or adds a short hint. Touch screens have no hover, so nothing important goes here.",
    zh: "给图标命名，或补一句说明。触屏没有悬停，重要内容不要放在这里。",
  },
  usage: `import { Tooltip, TooltipContent, TooltipTrigger } from "@my-design/ui/tooltip";

<Tooltip>
  <TooltipTrigger render={(props) => <Button variant="outline" {...props} />}>Publish</TooltipTrigger>
  <TooltipContent>Visible to anyone with the link</TooltipContent>
</Tooltip>`,
  props: [
    {
      name: "Tooltip.delay",
      type: "number",
      default: "600",
      text: {
        en: "How long the pointer rests before it opens, in milliseconds.",
        zh: "指针停留多久后出现，单位毫秒。",
      },
    },
    {
      name: "Tooltip.toggleable",
      type: "boolean",
      default: "false",
      text: { en: "Also opens on a press, for info buttons.", zh: "点按也能打开，用于说明按钮。" },
    },
    {
      name: "TooltipContent.side",
      type: '"top" | "bottom" | "left" | "right" | "start" | "end"',
      default: '"top"',
      text: {
        en: "The side it opens on. It flips when there is no room.",
        zh: "打开的方向，放不下时会翻到另一侧。",
      },
    },
  ],
  examples: {
    Hint: { en: "Hint and shortcut", zh: "说明与快捷键" },
    Sides: { en: "Sides", zh: "方向" },
  },
  demo: {
    en: {
      publish: "Publish",
      publishHint: "Visible to anyone with the link",
      search: "Search",
      top: "Top",
      right: "Right",
      bottom: "Bottom",
      left: "Left",
    },
    zh: {
      publish: "发布",
      publishHint: "拿到链接的人都能看",
      search: "搜索",
      top: "上",
      right: "右",
      bottom: "下",
      left: "左",
    },
  },
});
