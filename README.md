# My Design

A bilingual design guide built with React, TypeScript and Vite+.

`design.kawa.ee` serves the design site.

## Development

Use Node.js 22.22.2+, 24.15+ or 26+, and pnpm 12.30.1.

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

Host routing starts in `src/main.tsx`; content, styles and tests live in `src/content/`, `src/styles/` and `tests/`. See [AGENTS.md](AGENTS.md) for contribution rules and [docs/DESIGN.md](docs/DESIGN.md) for the design contract. The `commit-ci` workflow checks, tests and builds pull requests.

## Sharing assets

Images, icons and the sitemap are committed under `public/`. After changing their source content, run `pnpm run og` locally and commit the generated files. Install Chromium once with `pnpm exec playwright install --only-shell chromium`. Deployment builds use the committed assets directly.

## Deployment

Cloudflare Workers Builds deploys `main`: it runs `pnpm run build`, then `npx wrangler deploy`. `wrangler.jsonc` serves `dist/` at `design.kawa.ee`.
