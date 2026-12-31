import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "carousel",
  name: "Carousel",
  keywords: ["轮播", "slider", "gallery"],
  group: "display",
  primitive: "carousel",
  description: {
    en: "Slides in one row, moved by swiping, arrow keys or two buttons.",
    zh: "排成一行的内容，可以滑动，也可以用方向键或两个按钮翻页。",
  },
  usage: `import { Carousel, CarouselItem } from "@my-design/ui/carousel";

<Carousel aria-label="Photos" previousLabel="Previous" nextLabel="Next">
  <CarouselItem>1</CarouselItem>
  <CarouselItem>2</CarouselItem>
</Carousel>`,
  props: [
    {
      name: "previousLabel, nextLabel",
      type: "string",
      text: { en: "Names of the two buttons.", zh: "两个按钮的名称。" },
    },
    {
      name: "loop",
      type: "boolean",
      default: "false",
      text: { en: "Goes back to the first slide after the last.", zh: "最后一页之后回到第一页。" },
    },
  ],
  examples: { Slides: { en: "Slides", zh: "翻页" } },
  demo: {
    en: {
      carousel: "carousel",
      slide: "slide",
      label: "Notes",
      previous: "Previous notes",
      next: "Next notes",
      slides: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    },
    zh: {
      carousel: "轮播",
      slide: "一页",
      label: "笔记",
      previous: "上一页",
      next: "下一页",
      slides: ["周一", "周二", "周三", "周四", "周五"],
    },
  },
});
