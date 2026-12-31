import { Show } from "solid-js";
import App from "./App";
import { documents, followSiteLinks, route, syncLocaleMetadata } from "./lib/i18n";
import { DocumentPage } from "./components/Documents";
import "@my-design/ui/styles/index.css";
import "./styles/showcase.css";
import "./styles/examples.css";

syncLocaleMetadata();
followSiteLinks();

export default function DesignEntry() {
  const sample = () => documents().documents.find(({ id }) => route() === `documents/${id}`);
  return (
    <Show when={sample()} fallback={<App />}>
      {(document) => <DocumentPage document={document()} />}
    </Show>
  );
}
