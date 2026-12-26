import { Table } from "../components/ui/table";
import { useDemo } from "../lib/i18n";

function Deploys() {
  const c = useDemo("table");
  return (
    <Table>
      <thead>
        <tr>
          {c.columns.map((column) => (
            <th key={column}>{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {c.rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, index) => (
              <td key={index}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default [Deploys];
