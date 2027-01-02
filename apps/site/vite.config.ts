import { defineConfig } from "vite-plus";
import solid from "@solidjs/vite-plugin";
import { areaOf, pageMetadata, sharingPages, resolvePage } from "./src/lib/metadata";

import { renderMarkdown, renderMetadata, siteUrl } from "./scripts/site-metadata";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/setup.ts"],
    // One copy of Solid for the tests, the components and UI SDK.
    server: { deps: { inline: [/solid/, /ui-sdk/] } },
    // Let jsdom provide browser storage instead of Node's experimental storage.
    execArgv: ["--no-experimental-webstorage"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      reporter: ["text", "json-summary", "html"],
    },
  },
  resolve: { tsconfigPaths: true },
  build: { outDir: "../../dist", emptyOutDir: true },
  optimizeDeps: { exclude: ["@ui-sdk/core"] },
  plugins: [
    solid(),
    {
      name: "showcase-metadata",
      transformIndexHtml: {
        order: "pre",
        handler: (html, context) => {
          const url = new URL(context.originalUrl ?? context.path, "https://local.invalid");
          const page = resolvePage(url.pathname, url.search);
          return renderMetadata(html, page.locale, page.route);
        },
      },
      generateBundle: {
        order: "post",
        handler(_, bundle) {
          const index = bundle["index.html"];
          if (!index || index.type !== "asset") {
            throw new Error("Missing built HTML for localized sharing pages");
          }
          // Without these the browser finds the script of an area only after running the main one.
          const areaFiles = (route: string) => {
            if (route.startsWith("documents/")) return "";
            const name = `${areaOf(route)}Page`.toLowerCase();
            const area = Object.values(bundle).find(
              (file) => file.type === "chunk" && file.name.toLowerCase() === name,
            );
            if (!area || area.type !== "chunk" || !area.isDynamicEntry) return "";
            const loaded = [area.fileName, ...area.imports].filter(
              (file) => !html.includes(`/${file}"`),
            );
            return loaded
              .map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`)
              .join("\n");
          };
          const html = Buffer.from(index.source).toString();
          index.source = html.replace("</head>", `${areaFiles("")}</head>`);
          for (const page of sharingPages.filter((page) => page.path !== "/")) {
            this.emitFile({
              type: "asset",
              fileName: `${page.path.slice(1)}index.html`,
              source: renderMetadata(html, page.locale, page.route).replace(
                "</head>",
                `${areaFiles(page.route)}</head>`,
              ),
            });
          }
          for (const page of sharingPages) {
            this.emitFile({
              type: "asset",
              fileName: `${page.path.slice(1)}index.md`,
              source: renderMarkdown(page.locale, page.route),
            });
          }
          this.emitFile({
            type: "asset",
            fileName: "404.html",
            source: html
              .replace(/\s*<link rel="canonical"[^>]*>/, "")
              .replace(
                "<!-- site-metadata:end -->",
                '<meta name="robots" content="noindex" />\n<!-- site-metadata:end -->',
              ),
          });
          const home = pageMetadata("en");
          this.emitFile({
            type: "asset",
            fileName: "llms.txt",
            source: [
              `# ${home.siteName}`,
              "",
              `> ${home.description}`,
              "",
              "## Pages",
              "",
              ...sharingPages.map(
                (page) =>
                  `- [${page.title}](${new URL(page.path, siteUrl).href}) (${page.locale}): ${page.description}`,
              ),
              "",
            ].join("\n"),
          });
        },
      },
    },
  ],
});
