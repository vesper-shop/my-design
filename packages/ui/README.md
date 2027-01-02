# @my-design/ui

Solid 2 components, colors and type of a personal design system. Behavior, options and events come from [UI SDK](https://ui-sdk.dev) 0.1.0-beta.26; this package adds the look. See every component at [design.kawa.ee/components](https://design.kawa.ee/components/).

```bash
pnpm add @my-design/ui solid-js @solidjs/web
```

Import the styles once:

```css
@import "@my-design/ui/styles/index.css";
```

Each component brings its own styles, so a page loads only those of the components it uses.

With Tailwind 4, import `styles/tailwind.css` after `tailwindcss` instead. Tailwind's classes then use the same tokens and win over the components: `bg-surface`, `text-caption` with its line height, `font-strong`, `max-w-measure`, `rounded-lg`, `shadow-md`, `duration-fast`.

```tsx
import { Button } from "@my-design/ui/button";

<Button onClick={save}>Save</Button>;
```

Add the `dark` class to the root element for the dark theme; `revealTheme` from `@my-design/ui/theme` does it with a circle that spreads from the pressed button.

To use your own colors, set the `--color-*` tokens. `--color-ring` is the focus color and follows `--color-accent` unless you set it. Five more looks are in `styles/themes/`, such as `my-memos.css`; import one with `layer(components)` and set `data-theme`.

In Svelte, use the parts of [`@ui-sdk/svelte`](https://ui-sdk.dev) with the same styles: import `@my-design/ui/button.css` and so on for the components you use, or `styles/components.css` for all of them. Sizes and variants are attributes, such as `data-size="sm"`.
