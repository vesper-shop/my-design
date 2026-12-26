import App from "./App";
import { followSiteLinks, syncLocaleMetadata, useDocuments, useRoute } from "./lib/i18n";
import { DocumentPage } from "./components/Documents";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/showcase.css";
import "./styles/examples.css";

syncLocaleMetadata();
followSiteLinks();

export default function DesignEntry() {
  const route = useRoute();
  const sample = useDocuments().documents.find(({ id }) => route === `documents/${id}`);
  return sample ? <DocumentPage document={sample} /> : <App />;
}
