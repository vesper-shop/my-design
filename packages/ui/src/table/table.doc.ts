import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "table",
  name: "Table",
  keywords: ["表格"],
  group: "display",
  primitive: null,
  description: {
    en: "Rows that share the same columns. A wide table scrolls inside its own area.",
    zh: "列相同的多行数据。太宽时只在表格内部滚动。",
  },
  usage: `import { Table } from "@my-design/ui/table";

<Table>
  <thead>
    <tr>
      <th>Commit</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Update icons</td>
    </tr>
  </tbody>
</Table>`,
  props: [],
  examples: { Deploys: { en: "Deploys", zh: "部署记录" } },
  demo: {
    en: {
      columns: ["Commit", "Result", "Duration"],
      rows: [
        ["Update icons", "Deployed", "48 s"],
        ["Fix table width", "Deployed", "51 s"],
        ["Add calendar", "Failed", "12 s"],
      ],
    },
    zh: {
      columns: ["提交", "结果", "用时"],
      rows: [
        ["更新图标", "已部署", "48 秒"],
        ["修正表格宽度", "已部署", "51 秒"],
        ["加入日历", "失败", "12 秒"],
      ],
    },
  },
});
