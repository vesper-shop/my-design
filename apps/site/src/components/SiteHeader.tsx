import { Languages, Moon, Sun } from "@lucide/solid";
import { IconButton } from "@my-design/ui/icon-button";
import { content, locale, route, setLocale } from "../lib/i18n";
import { areaOf, areaPath, areas, pagePath } from "../lib/metadata";
import { changeTheme, dark } from "../lib/theme";

export function Brand() {
  return (
    <a class="site-brand" href={pagePath(locale())}>
      <img src="/avatar.webp" width={32} height={32} alt="" />
      {content().site.name}
    </a>
  );
}

export function AreaLinks() {
  const labels = () => content().navigation.areas;
  return (
    <nav class="site-links site-areas" aria-label={labels().label}>
      {areas.map((area) => (
        <a href={areaPath(locale(), area)} aria-current={areaOf(route()) === area && "page"}>
          {labels()[area]}
        </a>
      ))}
    </nav>
  );
}

export function Toolbar() {
  return (
    <div class="site-toolbar">
      <IconButton
        icon={dark() ? Sun : Moon}
        label={dark() ? content().toolbar.light : content().toolbar.dark}
        variant="outline"
        onClick={({ currentTarget }) => changeTheme(!dark(), currentTarget)}
      />
      <IconButton
        icon={Languages}
        label={content().toolbar.switchLanguage}
        variant="outline"
        onClick={() => setLocale(locale() === "en" ? "zh" : "en")}
      />
    </div>
  );
}

/** The top bar of the home page. Every other page has the sidebar. */
export function SiteHeader() {
  return (
    <header class="site-header">
      <Brand />
      <AreaLinks />
      <Toolbar />
    </header>
  );
}
