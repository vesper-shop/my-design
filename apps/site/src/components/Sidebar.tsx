import { createEffect, For, Show } from "solid-js";
import { Languages, Moon, Sun } from "@lucide/solid";
import { IconButton } from "@my-design/ui/icon-button";
import { components, content, locale, route, setLocale } from "../lib/i18n";
import { areaOf, areas, pagePath } from "../lib/metadata";
import { matches, query } from "../lib/search";
import { changeTheme, dark } from "../lib/theme";
import { ComponentSearch } from "./ComponentSearch";

export function Sidebar() {
  let list: HTMLElement | null = null;
  const area = () => areaOf(route());
  const areaLinks = () => content().navigation.areas;
  const linkGroups = () =>
    area() === "components"
      ? Object.entries(components().groups)
          .map(([id, label]) => ({
            id,
            label,
            links: matches()
              .filter((component) => component.group === id)
              .map((component) => ({
                title: component.name,
                href: pagePath(locale(), `components/${component.id}`),
                current: route() === `components/${component.id}`,
              })),
          }))
          .filter(({ links }) => links.length > 0)
      : content()
          .navigation.groups.filter((group) => group.area === area())
          .map(({ id, label }) => ({
            id,
            label,
            links: content()
              .sections.filter((section) => section.group === id)
              .map((section) => ({ title: section.title, href: `#${section.id}`, current: false })),
          }));
  createEffect(route, () => {
    list?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" });
  });
  return (
    <aside class="sidebar">
      <a class="sidebar-brand" href={pagePath(locale())}>
        <img src="/avatar.webp" width={32} height={32} alt="" />
        {content().site.name}
      </a>
      <nav class="sidebar-links sidebar-areas" aria-label={areaLinks().label}>
        {areas.map((id) => (
          <a
            href={pagePath(locale(), id === "design" ? "" : id)}
            aria-current={area() === id ? "page" : undefined}
          >
            {areaLinks()[id]}
          </a>
        ))}
      </nav>
      <Show when={area() === "components"}>
        <ComponentSearch />
      </Show>
      <nav
        class="sidebar-links sidebar-navigation"
        data-area={area()}
        data-searching={query() && route() !== "components" ? "" : undefined}
        aria-label={areaLinks()[area()]}
        ref={(element) => {
          list = element;
        }}
      >
        <For each={linkGroups()} keyed={(group) => group.id}>
          {(group) => (
            <div>
              <p class="muted">{group().label}</p>
              <ol class="plain-list" aria-label={group().label}>
                <For each={group().links} keyed={(link) => link.href}>
                  {(link) => (
                    <li>
                      <a
                        lang={area() === "components" ? "en" : undefined}
                        href={link().href}
                        aria-current={link().current ? "page" : undefined}
                      >
                        {link().title}
                      </a>
                    </li>
                  )}
                </For>
              </ol>
            </div>
          )}
        </For>
        <Show when={area() === "components" && matches().length === 0}>
          <p class="muted" role="status">
            {components().labels.noResults}
          </p>
        </Show>
      </nav>
      <div class="sidebar-footer">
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
    </aside>
  );
}
