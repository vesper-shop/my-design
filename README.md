# My Design

A bilingual design guide, component library and sticker page built with Solid 2, TypeScript, Vite+ and [UI SDK](https://ui-sdk.dev).

`design.kawa.ee` opens with a home page. `/guide/` serves the guide, `/components/` the components, `/themes/` five looks for them, and `/stickers/` Vesper's stickers and character notes.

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
| `pnpm test:package`      | Pack the package, install it in an empty project and build with it             |
| `pnpm run build`         | Check, test and build `dist/`                                                  |
| `pnpm run perf`          | Lighthouse budgets on the live site; needs the global `lhci` (`npm:@lhci/cli`) |
| `pnpm run preview`       | Preview the production build                                                   |

| Folder                    | Content                                          |
| ------------------------- | ------------------------------------------------ |
| `packages/ui/src/<id>/`   | One component: code, style, documentation, demos |
| `packages/ui/src/styles/` | Tokens, fonts, base styles, themes               |
| `apps/site/src/`          | Pages and copy in both languages                 |
| `apps/site/art/`          | Source art of the stickers page                  |
| `apps/site/scripts/`      | Sticker images, sharing images, Telegram export  |
| `apps/site/tests/`        | Unit and browser tests                           |

`packages/ui` is the npm package `@my-design/ui`; its [README](packages/ui/README.md) shows how to install it. `pnpm pack` there builds compiled types, JSX for the Solid compiler and the styles, without documentation or demos. The package is MIT licensed; the art and stickers are not part of it.

See [AGENTS.md](AGENTS.md) for contribution rules and [docs/DESIGN.md](docs/DESIGN.md) for the design contract. The `commit-ci` workflow checks, tests and builds pull requests.

## Sharing assets

Images, icons and the sitemap are committed under `apps/site/public/`. `icon-512.png` is the source of the avatar and the smaller icons. After changing it, the page titles or the component list, run `pnpm run og` locally and commit the generated files. Install Chromium once with `pnpm exec playwright install --only-shell chromium`. The images of the stickers page are generated from `apps/site/art/` on every build and are not committed.

## Telegram stickers

In `apps/site`, `pnpm run telegram` exports the current set as 512 px PNGs. `pnpm run telegram:publish` also creates the set with the Bot API; copy `.env.example` to `.env` and fill it in first. The `version` in `src/content/sticker-sheet.json` keeps each set apart.

## Releasing the package

Raise `version` in `packages/ui/package.json`, commit, then push a tag with the same number, such as `git tag v0.2.0 && git push origin v0.2.0`. The `release` workflow checks, tests, builds and publishes to npm through [trusted publishing](https://docs.npmjs.com/trusted-publishers), so no token is stored.

## Deployment

Cloudflare Workers Builds deploys `main`: it runs `pnpm run build`, then `npx wrangler deploy`. `wrangler.jsonc` serves `dist/` at `design.kawa.ee`.
