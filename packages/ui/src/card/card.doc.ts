import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "card",
  name: "Card",
  keywords: ["卡片", "panel"],
  group: "display",
  primitive: null,
  description: {
    en: "Groups one subject: a title, its content and its actions.",
    zh: "把同一件事的标题、内容和操作放在一起。",
  },
  usage: `import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@my-design/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Weekly backup</CardTitle>
    <CardDescription>Last run on Sunday</CardDescription>
    <CardAction>
      <IconButton icon={Ellipsis} label="More" />
    </CardAction>
  </CardHeader>
  <CardContent>128 files, 2.4 GB</CardContent>
  <CardFooter>
    <Button>Run now</Button>
  </CardFooter>
</Card>`,
  props: [],
  examples: {
    WithActions: { en: "With an action and a footer", zh: "带操作和底栏" },
    TextOnly: { en: "Title and text only", zh: "只有标题和文字" },
  },
  demo: {
    en: {
      title: "Weekly backup",
      description: "Last run on Sunday at 03:00",
      more: "More",
      content: "128 files, 2.4 GB. The three latest copies are kept.",
      run: "Run now",
      history: "History",
      plainTitle: "Reading list",
      plain: "12 articles, the oldest from June.",
    },
    zh: {
      title: "每周备份",
      description: "上次运行：周日 03:00",
      more: "更多",
      content: "128 个文件，共 2.4 GB，保留最近三份。",
      run: "立即运行",
      history: "历史记录",
      plainTitle: "稍后阅读",
      plain: "12 篇文章，最早的是 6 月存的。",
    },
  },
});
