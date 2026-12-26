# My Design

A bilingual design guide and component library built with React, TypeScript, Vite+ and [UI SDK](https://ui-sdk.dev).

`design.kawa.ee` serves the guide, and `design.kawa.ee/components/` the components.

## Development

Use Node.js 22.22.2+, 24.15+ or 26+, and pnpm 12.31.0.

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

| Command                  | Purpose                                                                        |
| ------------------------ | ------------------------------------------------------------------------------ |
| `pnpm run format`        | Format source                                                                  |
| `pnpm run check`         | Check formatting, lint and types                                               |
| `pnpm test`              | Run tests                                                                      |
| `pnpm run test:coverage` | Report application coverage                                                    |
| `pnpm test:e2e`          | Build, then smoke-test the site in Chromium                                    |
| `pnpm run build`         | Check, test and build `dist/`                                                  |
| `pnpm run perf`          | Lighthouse budgets on the live site; needs the global `lhci` (`npm:@lhci/cli`) |
| `pnpm run preview`       | Preview the production build                                                   |

| Folder               | Content                                       |
| -------------------- | --------------------------------------------- |
| `src/components/ui/` | The components                                |
| `src/demos/`         | Their examples                                |
| `src/components/`    | The pages of this site                        |
| `src/content/`       | Copy in both languages and the component list |
| `src/lib/`           | Routing, language, theme and page metadata    |
| `src/styles/`        | Tokens, components and page layout            |
| `tests/`             | Unit and browser tests                        |

To use a component in another project, install `@ui-sdk/react`, `lucide-react` and the three `@fontsource-variable` packages. Then copy its file, the files it imports and `src/styles/` without `showcase.css` and `examples.css`, which belong to this site.

See [AGENTS.md](AGENTS.md) for contribution rules and [docs/DESIGN.md](docs/DESIGN.md) for the design contract. The `commit-ci` workflow checks, tests and builds pull requests.

## Sharing assets

Images, icons and the sitemap are committed under `public/`. `icon-512.png` is the source of the avatar and the smaller icons. After changing it, the page titles or the component list, run `pnpm run og` locally and commit the generated files. Install Chromium once with `pnpm exec playwright install --only-shell chromium`. Deployment builds use the committed assets directly.

## Deployment

Cloudflare Workers Builds deploys `main`: it runs `pnpm run build`, then `npx wrangler deploy`. `wrangler.jsonc` serves `dist/` at `design.kawa.ee`.
