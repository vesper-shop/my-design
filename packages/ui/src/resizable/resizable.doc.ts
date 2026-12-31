import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "resizable",
  name: "Resizable",
  keywords: ["分栏", "拖动调整", "split", "panels"],
  group: "display",
  primitive: "resizable",
  description: {
    en: "Two or more panes with a line between them to drag. Arrow keys move it too.",
    zh: "几个并排的面板，拖动中间的线调整宽度，也可以用方向键。",
  },
  usage: `import { Resizable, ResizableHandle, ResizablePanel } from "@my-design/ui/resizable";

<Resizable>
  <ResizablePanel defaultSize={35} minSize={20}>List</ResizablePanel>
  <ResizableHandle aria-label="Resize the list" />
  <ResizablePanel>Note</ResizablePanel>
</Resizable>`,
  props: [
    {
      name: "Resizable.orientation",
      type: '"horizontal" | "vertical"',
      default: '"horizontal"',
      text: { en: "Which way the panes are laid out.", zh: "面板的排列方向。" },
    },
    {
      name: "ResizablePanel.defaultSize, minSize",
      type: "number",
      text: { en: "Sizes as percentages.", zh: "宽度，用百分比。" },
    },
  ],
  examples: { Panes: { en: "Two panes", zh: "两栏" } },
  demo: {
    en: { handle: "Resize the list", list: "List", note: "Note" },
    zh: { handle: "调整列表宽度", list: "列表", note: "笔记" },
  },
});
