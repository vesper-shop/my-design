import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "collapsible",
  name: "Collapsible",
  keywords: ["折叠", "展开"],
  group: "display",
  primitive: "collapsible",
  description: { en: "Hides details that few people need.", zh: "收起多数人用不到的细节。" },
  usage: `import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@my-design/ui/collapsible";

<Collapsible>
  <CollapsibleTrigger>3 changed files</CollapsibleTrigger>
  <CollapsibleContent>src/app.tsx</CollapsibleContent>
</Collapsible>`,
  props: [
    {
      name: "defaultOpen",
      type: "boolean",
      default: "false",
      text: { en: "Whether it starts open.", zh: "一开始是否展开。" },
    },
    {
      name: "onOpenChange",
      type: "(open: boolean) => void",
      text: { en: "Runs when it opens or closes.", zh: "展开或收起时执行。" },
    },
  ],
  examples: { Basic: { en: "Basic", zh: "基本" } },
  demo: { en: { trigger: "3 changed files" }, zh: { trigger: "3 个改动的文件" } },
});
