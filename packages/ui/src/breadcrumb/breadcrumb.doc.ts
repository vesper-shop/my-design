import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "breadcrumb",
  name: "Breadcrumb",
  keywords: ["面包屑"],
  group: "navigation",
  primitive: null,
  description: {
    en: "Where this page sits, with links to the levels above.",
    zh: "当前页所在的位置，可以回到上面几级。",
  },
  usage: `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@my-design/ui/breadcrumb";

<Breadcrumb aria-label="Breadcrumb">
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/notes">Notes</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Typography</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
  props: [
    {
      name: "Breadcrumb.aria-label",
      type: "string",
      text: { en: "The name of the navigation.", zh: "这组导航的名称。" },
    },
  ],
  examples: { Basic: { en: "Basic", zh: "基本" } },
  demo: {
    en: { label: "Breadcrumb", home: "Notes", folder: "Typography", page: "Line height" },
    zh: { label: "路径", home: "笔记", folder: "排版", page: "行高" },
  },
});
