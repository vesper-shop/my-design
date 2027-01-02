import { dynamicComponent, Show } from "solid-js";
import { Toaster } from "@my-design/ui/toast";
import { content, route } from "./lib/i18n";
import { areaOf } from "./lib/metadata";
import { pages } from "./lib/pages";
import { Sidebar } from "./components/Sidebar";
import { SiteHeader } from "./components/SiteHeader";

export default function App() {
  const Page = dynamicComponent(() => pages[areaOf(route())]);
  return (
    <>
      <a class="skip-link" href="#main">
        {content().labels.skip}
      </a>
      <Show when={areaOf(route()) === "home"} fallback={<Sidebar />}>
        <SiteHeader />
      </Show>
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
