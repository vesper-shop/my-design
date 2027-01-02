import { createSignal, type Component } from "solid-js";
import type { ComponentDoc, DemoText } from "@ui/doc";
import { docs } from "@my-design/ui/docs";
import type { Locale } from "./locale";
import { areaOf, findComponent, type Area } from "./metadata";

type Demo = Component<{ text: DemoText; locale: Locale }>;

const downloads = {
  home: () => import("../components/HomePage"),
  guide: () => import("../components/GuidePage"),
  components: () => import("../components/ComponentsPage"),
  themes: () => import("../components/ThemesPage"),
  stickers: () => import("../components/StickersPage"),
};
const demoDownloads = import.meta.glob<Record<string, Demo>>("@ui/*/*.demo.tsx", {
  import: "default",
});

export const pages: { [area in Area]?: Component } = {};
const [demos, setDemos] = createSignal(new Map<string, Record<string, Demo>>());
export { demos };

async function loadDemos(shown: ComponentDoc<string, DemoText>[]) {
  const added = new Map<string, Record<string, Demo>>();
  await Promise.all(
    Object.entries(demoDownloads).flatMap(([path, download]) =>
      shown
        .filter(({ id }) => path.endsWith(`/${id}/${id}.demo.tsx`) && !demos().has(id))
        .map(async ({ id }) => added.set(id, await download())),
    ),
  );
  if (added.size > 0) setDemos((loaded) => new Map([...loaded, ...added]));
}

/** The overview opens with its first group. The others follow below it. */
async function loadComponents(route: string) {
  const component = findComponent(route);
  if (component) return loadDemos([component]);
  await loadDemos(docs.filter(({ group }) => group === docs[0].group));
  void loadDemos(docs);
}

/** What a route shows is downloaded before the route is rendered. */
export async function loadPage(route: string) {
  if (route.startsWith("documents/")) return;
  const area = areaOf(route);
  const [page] = await Promise.all([
    area in pages ? null : downloads[area](),
    area === "components" ? loadComponents(route) : null,
  ]);
  if (page) pages[area] = page.default;
}
