import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "pagination",
  name: "Pagination",
  keywords: ["分页", "翻页", "page"],
  group: "navigation",
  primitive: "pagination",
  description: {
    en: "Links to the pages of a long list. Pass getHref so each page has an address.",
    zh: "长列表的页码。传入 getHref，每一页就有自己的地址。",
  },
  usage: `import { Pagination } from "@my-design/ui/pagination";

<Pagination
  aria-label="Pages"
  pageCount={12}
  getHref={(page) => \`/notes?page=\${page}\`}
  previousLabel="Previous page"
  nextLabel="Next page"
/>`,
  props: [
    {
      name: "pageCount",
      type: "number",
      text: { en: "How many pages there are.", zh: "一共几页。" },
    },
    {
      name: "getHref",
      type: "(page: number) => string",
      text: {
        en: "The address of a page. Without it, pages are buttons.",
        zh: "每一页的地址。不传时页码是按钮。",
      },
    },
    {
      name: "previousLabel, nextLabel",
      type: "string",
      text: { en: "Names of the two arrows.", zh: "两个箭头的名称。" },
    },
  ],
  examples: { Pages: { en: "Pages", zh: "页码" } },
  demo: {
    en: { label: "Pages", previous: "Previous page", next: "Next page" },
    zh: { label: "页码", previous: "上一页", next: "下一页" },
  },
});
