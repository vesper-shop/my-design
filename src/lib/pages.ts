import type LibraryPage from "../components/LibraryPage";

export const pages: { library: typeof LibraryPage | null } = { library: null };

/** The component pages are a download of their own, finished before a route to them is rendered. */
export async function loadPage(route: string) {
  if (route.startsWith("components"))
    pages.library = (await import("../components/LibraryPage")).default;
}
