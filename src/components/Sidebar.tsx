import { useEffect, useRef } from "react";
import { Languages, Moon, Sun } from "lucide-react";
import { library } from "../content/library";
import { setLocale, useComponents, useContent, useLocale } from "../lib/i18n";
import { pagePath } from "../lib/metadata";
import type { useTheme } from "../lib/theme";
import { IconButton } from "./ui/icon-button";
import { SegmentedControl, SegmentedControlItem } from "./ui/segmented-control";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

const themes = [
  { id: "light", icon: Sun },
  { id: "dark", icon: Moon },
] as const;

export function Sidebar({
  route,
  dark,
  changeTheme,
}: { route: string } & ReturnType<typeof useTheme>) {
  const { site, navigation, sections, toolbar } = useContent();
  const { groups } = useComponents();
  const locale = useLocale();
  const list = useRef<HTMLElement>(null);
  const area = route ? "components" : "design";
  const linkGroups = route
    ? Object.entries(groups).map(([id, label]) => ({
        id,
        label,
        links: library
          .filter((component) => component.group === id)
          .map((component) => ({
            title: component.name,
            href: pagePath(locale, `components/${component.id}`),
            current: route === `components/${component.id}`,
          })),
      }))
    : navigation.groups.map(({ id, label }) => ({
        id,
        label,
        links: sections
          .filter((section) => section.group === id)
          .map((section) => ({ title: section.title, href: `#${section.id}`, current: false })),
      }));
  useEffect(() => {
    list.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" });
  }, [route]);
  return (
    <aside className="sidebar">
      <a className="sidebar-brand" href={pagePath(locale)}>
        <img src="/avatar.webp" width={32} height={32} alt="" />
        {site.name}
      </a>
      <nav className="segments sidebar-areas" aria-label={navigation.areas.label}>
        <a href={pagePath(locale)} aria-current={area === "design" ? "page" : undefined}>
          {navigation.areas.design}
        </a>
        <a
          href={pagePath(locale, "components")}
          aria-current={area === "components" ? "page" : undefined}
        >
          {navigation.areas.components}
        </a>
      </nav>
      <nav
        className="sidebar-navigation"
        data-area={area}
        aria-label={navigation.areas[area]}
        ref={list}
      >
        {linkGroups.map((group) => (
          <div key={group.id}>
            <p className="muted">{group.label}</p>
            <ol className="plain-list" aria-label={group.label}>
              {group.links.map(({ title, href, current }) => (
                <li key={href}>
                  <a href={href} aria-current={current ? "page" : undefined}>
                    {title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <SegmentedControl
          aria-label={toolbar.theme}
          value={dark ? "dark" : "light"}
          onValueChange={(value) =>
            changeTheme(value === "dark", document.getElementById(`theme-${value}`))
          }
        >
          {themes.map(({ id, icon: Icon }) => (
            <Tooltip key={id} type="label">
              <TooltipTrigger render={<SegmentedControlItem value={id} id={`theme-${id}`} />}>
                <Icon aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>{toolbar[id]}</TooltipContent>
            </Tooltip>
          ))}
        </SegmentedControl>
        <IconButton
          icon={Languages}
          label={toolbar.switchLanguage}
          variant="secondary"
          onClick={() => setLocale(locale === "en" ? "zh" : "en")}
        />
      </div>
    </aside>
  );
}
