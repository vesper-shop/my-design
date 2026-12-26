import { useContent, useRoute } from "./lib/i18n";
import { pages } from "./lib/pages";
import { useTheme } from "./lib/theme";
import { DesignPage } from "./components/DesignPage";
import { Sidebar } from "./components/Sidebar";
import { Toaster } from "./components/ui/toast";

export default function App() {
  const content = useContent();
  const route = useRoute();
  const { dark, changeTheme } = useTheme();
  return (
    <>
      <a className="skip-link" href="#main">
        {content.labels.skip}
      </a>
      <Sidebar route={route} dark={dark} changeTheme={changeTheme} />
      <div className="page" id="top">
        <main id="main" tabIndex={-1}>
          {route ? pages.library && <pages.library route={route} /> : <DesignPage dark={dark} />}
        </main>
        <footer className="split-row small muted">
          <span lang="en">{content.site.name}</span>
          <a href="#top">{content.labels.back}</a>
        </footer>
      </div>
      <Toaster label={content.labels.notifications} closeLabel={content.labels.close} />
    </>
  );
}
