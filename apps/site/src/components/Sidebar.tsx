import { createEffect, For, Show } from "solid-js";
import { components, content, locale, route } from "../lib/i18n";
import { areaOf, pagePath } from "../lib/metadata";
import { matches, query } from "../lib/search";
import { ComponentSearch } from "./ComponentSearch";
import { AreaLinks, Brand, Toolbar } from "./SiteHeader";

export function Sidebar() {
  let list: HTMLElement | null = null;
  const area = () => areaOf(route());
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
      <Brand />
      <AreaLinks />
      <Show when={area() === "components"}>
        <ComponentSearch />
      </Show>
      <nav
        class="site-links sidebar-navigation"
        data-area={area()}
        data-searching={query() !== "" && route() !== "components"}
        aria-label={content().navigation.areas[area()]}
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
                        lang={area() === "components" && "en"}
                        href={link().href}
                        aria-current={link().current && "page"}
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
      <Toolbar />
    </aside>
  );
}
