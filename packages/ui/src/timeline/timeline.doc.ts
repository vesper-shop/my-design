import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "timeline",
  name: "Timeline",
  keywords: ["时间线", "时间轴"],
  group: "display",
  primitive: "timeline",
  description: { en: "Events in order, each with a time.", zh: "按时间排列的事件。" },
  usage: `import {
  Timeline,
  TimelineDescription,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@my-design/ui/timeline";

<Timeline aria-label="Deploys">
  <TimelineItem status="complete">
    <TimelineTitle>Deployed</TimelineTitle>
    <TimelineTime dateTime="2026-09-12T14:32">14:32</TimelineTime>
    <TimelineDescription>Took 48 seconds.</TimelineDescription>
  </TimelineItem>
</Timeline>`,
  props: [
    {
      name: "TimelineItem.status",
      type: '"complete" | "current" | "upcoming"',
      text: { en: "Where the event stands in a process.", zh: "事件在流程里的位置。" },
    },
    {
      name: "TimelineTime.dateTime",
      type: "string",
      text: { en: "The same time in a form machines can read.", zh: "机器能读的时间。" },
    },
  ],
  examples: {
    Process: { en: "A process", zh: "流程" },
    History: { en: "Without status", zh: "不带状态" },
  },
  demo: {
    en: {
      process: "Deploy",
      steps: [
        ["Checks passed", "14:30", "41 tests in 6 seconds."],
        ["Building", "14:31", "Compiling 34 files."],
        ["Deploy", "", "Starts when the build is done."],
      ],
      history: "History",
      events: [
        ["Published", "September 12"],
        ["Second draft", "September 10"],
        ["Created", "September 8"],
      ],
    },
    zh: {
      process: "部署",
      steps: [
        ["检查通过", "14:30", "41 项测试，用时 6 秒。"],
        ["正在构建", "14:31", "编译 34 个文件。"],
        ["部署", "", "构建完成后开始。"],
      ],
      history: "历史记录",
      events: [
        ["发布", "9 月 12 日"],
        ["第二稿", "9 月 10 日"],
        ["创建", "9 月 8 日"],
      ],
    },
  },
});
