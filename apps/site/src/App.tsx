import { dynamicComponent } from "solid-js";
import { Toaster } from "@my-design/ui/toast";
import { content, route } from "./lib/i18n";
import { areaOf } from "./lib/metadata";
import { pages } from "./lib/pages";
import { DesignPage } from "./components/DesignPage";
import { Sidebar } from "./components/Sidebar";

export default function App() {
  const Page = dynamicComponent(() => {
    const area = areaOf(route());
    return area === "design" ? DesignPage : pages[area];
  });
  return (
    <>
      <a class="skip-link" href="#main">
        {content().labels.skip}
      </a>
      <Sidebar />
      <div class="page" id="top">
        <main id="main" tabindex={-1}>
          <Page />
        </main>
        <footer class="split-row small muted">
          <span lang="en">{content().site.name}</span>
          <a href="#top">{content().labels.back}</a>
        </footer>
      </div>
      <Toaster label={content().labels.notifications} closeLabel={content().labels.close} />
    </>
  );
}
