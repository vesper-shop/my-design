import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import DesignEntry from "./DesignEntry";

const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");

createRoot(root).render(
  <StrictMode>
    <DesignEntry />
  </StrictMode>,
);
