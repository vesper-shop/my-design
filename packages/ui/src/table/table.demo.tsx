import { For } from "solid-js";
import { Table } from "./table";
import { defineDemos } from "../doc";
import doc from "./table.doc";

export default defineDemos(doc, {
  Deploys(props) {
    return (
      <Table>
        <thead>
          <tr>
            <For each={props.text.columns}>{(column) => <th>{column}</th>}</For>
          </tr>
        </thead>
        <tbody>
          <For each={props.text.rows}>
            {(row) => (
              <tr>
                <For each={row}>{(cell) => <td>{cell}</td>}</For>
              </tr>
            )}
          </For>
        </tbody>
      </Table>
    );
  },
});
