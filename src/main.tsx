import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import DesignEntry from "./DesignEntry";
import { resolvePage } from "./lib/metadata";
import { loadPage } from "./lib/pages";

const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");

void loadPage(resolvePage(location.pathname, location.search).route).then(() =>
  createRoot(root).render(
    <StrictMode>
      <DesignEntry />
    </StrictMode>,
  ),
);
