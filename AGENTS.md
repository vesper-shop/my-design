# Repository instructions

## Read first

- Read [docs/DESIGN.md](docs/DESIGN.md) before changing visuals, content or interactions.
- Read [README.md](README.md) for setup and project entry points.
- CSS files are the source of truth for values; DESIGN.md defines their intended use. Update both when changing the contract.

## Scope and implementation

- Make restrained changes to the requested area. Preserve unrelated work.
- Use Conventional Commits: `type(scope): description`, with an optional scope, for example `feat: add a typography study` or `ci: validate commit messages`. The `commit-ci` workflow checks, tests and builds pull requests.
- Use TypeScript and the existing Vite+ toolchain. Do not add `.mjs` or `.cjs` files or a second formatter, linter or build system.
- Use the pnpm version pinned in `package.json` and `pnpm-lock.yaml`; do not introduce other package-manager lockfiles.
- Pin direct dependencies to exact versions and update the lockfile together. Do not add dependency overrides or hardcode a host in development and preview scripts. Keep only dependencies with an actual application, testing or tooling use.
- Prefer inferred types and explicit data models. Do not silence errors with type assertions or non-null assertions.
- Extract helpers only for shared behavior or a substantial algorithm. Avoid one-use wrappers and unnecessary dependencies.
- Keep display copy in the locale JSON files, and the text of a component in its `.doc.ts`. English is the base and fallback locale; maintain Chinese translations with the same structure. Select the initial interface language from browser preferences unless a saved manual choice or explicit Chinese URL takes priority. Keep code, identifiers and font names stable across languages.
- Do not embed developer filesystem paths or external project contents in application code.
- Tokens have three layers, described in DESIGN.md: `palette.css`, `tokens.css`, then `--<id>-*` in a component. Only the token blocks in `styles/themes/` keep other colors.
- Write each style once. Compose the shared classes (`panel`, `card-grid`, `split-row`, `button-row`, `stack`, `plain-list`, `measure`, `card-title`, `small`, `muted`, `meta`) in the markup, and add a class only for what differs. Remove classes that no component uses.
- Build pages from the parts in `packages/ui` through their props instead of overriding their styles.
- Use the existing Lucide icons and accessible controls. Preserve form input when changing locale or theme.

## Components

- `packages/ui` is the only component package. It follows shadcn/ui names and wraps `@ui-sdk/solid`, which supplies behavior, focus and ARIA. Read the installed types before changing a part.
- This is Solid 2: do not destructure reactive props, read signals inside JSX or an effect's compute function, and spread the `render` part last.
- What a part does, its options, events and state attributes, is decided by UI SDK. Pass them through under their own names. This package decides only looks: `variant`, `size`, fixed compositions, tokens and file paths.
- Once published, component names, props, tokens, `data-slot` styles and import paths are a contract. Ask before changing or removing one, and before moving to a UI SDK version that does.
- Re-export a part that needs no change. Wrap it only to add a variant, an icon or a fixed composition.
- Style parts by `data-slot` and the state attributes UI SDK sets, in `packages/ui/src/<id>/<id>.css`. `<id>.tsx` imports it, and `styles/components.css` lists it for projects without Solid. A rule shared by three or more components goes in `surfaces.css` or `shared.css`, or in `states.css` when it has to win over a component.
- Parts take their text as props. They do not read the locale files.
- A component is one folder, `packages/ui/src/<id>/`: `<id>.tsx`, `<id>.css` if it has styles, `<id>.doc.ts` with its text in both languages, its props and the other names people search for, and `<id>.demo.tsx` with one demo per example. Add it to `docs.ts`, then run `pnpm run og` to update the sitemap.

## Verification

- Do not use `typeof`, `as`, `!`, `unknown` or `any` in types or at runtime. Write the type out, take it from the library by name, or let a function infer it, as `defineDemos` does.
- Do not add unit tests after the code is written. Prefer end-to-end tests of whole features that leave a repeatable result. To test a part alone, first list how it can fail, then write the code.
- Before adding complexity for a speculative or very unlikely race or security edge case, explain the concrete failure, its likelihood and the cost, and get agreement.
- Put a rule in types, lint or a test when it can be checked there. Keep prose for judgment calls, and delete text that restates code.
- Keep all test files in `apps/site/tests/`. Do not mix `.test.ts` files into application source or add a second test location.
- For visual changes, inspect both themes and languages at desktop and narrow widths when browser access is available. State clearly if visual verification was unavailable.

## Documentation maintenance

- Keep agent workflow instructions here, design rules in `docs/DESIGN.md`, and setup instructions in README.md.
- Document the current implementation, not abandoned directions or conversation history.
- Keep documentation in English. Chinese interface translations belong in `*.zh.json`.
