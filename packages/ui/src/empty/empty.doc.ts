import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "empty",
  name: "Empty",
  keywords: ["空状态", "没有内容", "no results", "blank"],
  group: "feedback",
  primitive: null,
  description: {
    en: "What a list shows before it has anything, with the action that adds the first item.",
    zh: "列表还没有内容时显示什么，并放上添加第一项的操作。",
  },
  usage: `import { Button } from "@my-design/ui/button";
import { Empty, EmptyDescription, EmptyTitle } from "@my-design/ui/empty";

<Empty>
  <EmptyTitle>No notes yet</EmptyTitle>
  <EmptyDescription>Notes you write show up here.</EmptyDescription>
  <Button>Write a note</Button>
</Empty>`,
  props: [],
  examples: { FirstItem: { en: "Before the first item", zh: "还没有内容" } },
  demo: {
    en: {
      title: "No notes yet",
      description: "Notes you write show up here.",
      action: "Write a note",
    },
    zh: { title: "还没有笔记", description: "写下的笔记会出现在这里。", action: "写笔记" },
  },
});
