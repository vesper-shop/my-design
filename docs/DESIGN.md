# Design contract

## Identity

A personal design system with a quiet, tool-like interface: warm neutrals, flat surfaces, one solid button, and ice blue for focus and selection. The author's avatar is the brand mark, the browser icon and the picture on social cards, as on the author's other sites.

The site opens with a home page at `/`: the name of the system, one line about it, links to the library and the guide, and a wall of working examples. It adds no values or rules. Everything else belongs to one of four areas:

- The design guide at `/guide/` holds values and the rules for using them. A working example belongs there only when it shows a rule. Do not list components, variants or props in it.
- The component library at `/components/` shows every component with its examples, usage and props. It follows the guide and adds no rules of its own.
- The themes page at `/themes/` shows the same interface in five looks. Each look can be tried on the whole site until the page is loaded again.
- The stickers page at `/stickers/` holds Vesper's stickers, profile, outfits and art. It uses the same components; gold appears only on the portrait ring and hovered pictures.

Every element has to carry information. Do not add eyebrow labels, chapter numbers, slogans, glows, decorative gradients or decorative panels. Say a thing once: a title names the object, a button names the action, and a description adds what the title does not say.

## Sources of truth

| Concern                                      | File                                                                                              |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Physical colors                              | `packages/ui/src/styles/palette.css`                                                              |
| Semantic roles, type, shape and motion       | `packages/ui/src/styles/tokens.css`                                                               |
| Bundled fonts and their fallback metrics     | `packages/ui/src/styles/fonts.css`                                                                |
| What an app imports, with cascade layers     | `index.css`, or `tailwind.css` for Tailwind apps, in `packages/ui/src/styles/`                    |
| Rules components rely on, theme reveal       | `packages/ui/src/styles/base.css`                                                                 |
| Headings, text and helper classes            | `packages/ui/src/styles/global.css`                                                               |
| Shared parts and states of components        | `surfaces.css`, `shared.css` and `states.css` in `packages/ui/src/styles/`                        |
| A component, its style, documentation, demos | `packages/ui/src/<id>/`                                                                           |
| Component order                              | `packages/ui/src/docs.ts`                                                                         |
| Home, sidebar and page layout                | `apps/site/src/styles/showcase.css`                                                               |
| Comparison, comments, printable documents    | `apps/site/src/styles/examples.css`                                                               |
| English copy                                 | `showcase.json`, `components.json`, `documents.json`, `stickers.json` in `apps/site/src/content/` |
| Chinese copy                                 | Matching `*.zh.json` files                                                                        |

The site reads displayed values from computed tokens. Do not keep a second table of numbers in components or in this file.

## Tokens

Three layers, each pointing only at the one before it:

1. `palette.css` holds raw colors. Only `tokens.css` reads it.
2. `tokens.css` gives them meanings: color roles, shadows, type, radius, motion and control sizes.
3. A component's own CSS declares `--<id>-*` tokens where a variant, size or state changes a value. The rule for the variant then only changes the token. A value that never changes needs no token, and no component reads another's.

A theme changes layers two and three.

## Color

- Light is the default and does not follow the system. The sidebar control switches to dark and the choice is saved. Documents always print light.
- The guide shows colors by use: surfaces, lines, text, accent and status.
- Neutrals are warm in both themes. Avoid blue-tinted grays and deep blue.
- The main button, switched-on controls, the current tab and sent messages use ink, the text color.
- Ice blue marks keyboard focus, selected text and highlighted code lines. It is not a button or link color.
- Green, ochre and red name a status. Beside a status icon the message stays in the text color; an alert tints the whole shape, and a status badge is a gray word beside a colored dot. A destructive button is a light button with red text.
- Text meets 4.5:1 on background, surface, muted and the status tints. The focus ring and `--color-control`, the edge of a checkbox or radio and the track of a switch that is off, meet 3:1. With the system's increased contrast, lines use the text colors.

## Typography

| Role  | Family          | Use                             |
| ----- | --------------- | ------------------------------- |
| Sans  | Hanken Grotesk  | Interface and body text         |
| Serif | Source Serif 4  | Titles, articles and quotations |
| Mono  | Source Code Pro | Code, tokens, amounts and times |

The Latin subsets of three fonts are bundled in `packages/ui/src/fonts/`. Chinese uses system fonts, so do not promise a specific one. `Hanken Grotesk Fallback` and `Source Serif 4 Fallback` adjust local fonts to the metrics of the web fonts; measure them again when a font changes.

- Spacing sets the hierarchy: 4–8px inside a group, 20–24px between groups, more above a heading than below it. If that is not enough, change one of size, weight, color or a line.
- Choose the typeface and size, then the line length, then the line height.
- `--measure` limits running text: `65ch` for English and `40ic` for Chinese. Set it on one container so that a title and its text share an edge.
- Larger type is set tighter. English titles also tighten their tracking; Chinese titles do not.
- `--font-heading` sets page and section titles and the titles of cards, dialogs, popovers, empty states and the calendar. Smaller headings, labels, alerts, toasts and rows stay in the sans.
- Weights are 400, 500 and 600. Page and section titles use `--weight-display`, which is 400; the smaller serif titles use 600. No text is smaller than `--text-caption`.
- Titles use `text-wrap: balance` and paragraphs use `pretty`. Join a number and its unit with a non-breaking space.
- Inline code is `0.92em`. Numbers that change or line up use tabular figures.
- Chinese pages turn on `text-autospace`; code turns it off. Quotations are italic in English and upright in Chinese.

## Layers

Everything is flat: plain colors and 1px lines, without gradients, highlights, inner shadows or frosted glass.

- Cards, fields and light buttons are `--color-surface` with a `--color-border` line. Tracks, hover and pressed parts use `--color-muted`.
- Only a layer that covers content casts a shadow: `--shadow-md` for menus and toasts, `--shadow-lg` for dialogs and drawers.
- Scroll bars are never shown, except in forced colors. A cut-off row or a faded edge says there is more, and every area also scrolls by keyboard.
- Lines divide rows, columns and page areas.
- Nested corners are concentric: the inner radius is the outer radius minus the padding. Cards and dialogs use `corner-shape: squircle` where it is supported.

## Themes

`packages/ui/src/styles/themes/` holds five looks, one file each, set with `data-theme` on the page or on one part of it. A look changes token values, for both light and dark, may bring its own fonts, and adds a few rules for its signature. It never changes markup. A look keeps its own colors in its token block, not in its rules, and each look meets the same contrast minimums.

## Layout

- The home page has a top bar and no sidebar. Its title and two buttons are centered, and the examples below fill up to 1440px in four columns, three, two or one as the window narrows. They come from the library and the themes page; order them so the columns end at about the same height.
- The guide has two groups of chapters. Foundations hold the values: principles, color, typography, spacing and shape, layers, motion. In use shows them applied: patterns, specimens, usage.
- The library has five groups of components: actions, forms, feedback, display, navigation. Its overview frames the first example of each, in three columns, two or one as the page narrows; a card is as tall as its example. A component page sets its examples in two columns directly on the page, under small gray labels, then a line, the props and the usage.
- Every other page has the sidebar. It is 216px wide: the brand, the home page and the four areas, the links of the current area and a footer. In the library a search field narrows the links, and the overview, as you type. It also knows the other names people use for a component; / moves to it and Enter opens the first match. The links scroll on their own between two lines, and the page stays still when they reach an end. The footer holds one theme button and one language button, icons only. At widths up to 960px or heights up to 640px the sidebar becomes a top bar with both buttons beside the brand, and the chapters scroll in one line.
- A pattern is one row: the rule and what to avoid on the left, one working example on the right. Typefaces use the same row.
- The first page of an area opens with a title in `--text-display`. A component page uses `--text-section`, so its examples start higher.
- The content column is at most 1040px. Chapters are separated by space, not rules.
- Specimens show three across and stack from 1100px down. Other grids stack from 720px down. Wide tables scroll on their own; the page never scrolls sideways.

## Controls

- The current choice in tabs and in a segmented control is underlined in ink. Neither has a track behind it.
- An amount is a 2px line, with its value in small mono beside the label.
- Plain labels have a rounded face or edge. States do not: a badge for a state is a dot, or its icon, and a word.
- One solid button per view. Other actions are light buttons, or ghost icons inside a card. A control that is not available is shown at half opacity.
- Hover styles sit inside `@media (hover: hover)`, so a tapped control does not keep them. Pressed, open and selected states have rules of their own.
- Controls are 36px high, and 44px on touch screens, where fields use 16px text so iOS does not zoom.
- A button with a leading icon has 4px less padding on that side.
- A focused field turns its line ice blue inside a faint 3px band. Buttons, tabs and links get a 2px ring.
- Icon buttons have a tooltip that is also their accessible name. Escape dismisses it.
- An error replaces the hint below its field, and focus moves to the first one.
- Popups open in the browser's top layer beside their trigger. Escape or a press outside closes them and focus returns to the trigger. A delete confirmation needs a choice.
- Dialog titles say what will happen, and both buttons name their action.
- Durations are 100, 180 and 320ms. `--ease-out` is for appearing and pressing, `--ease-in` for leaving, `--ease-in-out` for sliding in place. Motion answers an action and runs once; only loading indicators repeat. All of it stops with the system's reduced-motion setting.
- Switching the theme reveals the new one in a circle from the theme button for 500ms. With reduced motion, or in browsers without view transitions, it changes at once.

## Languages

English is the base and the fallback. The first visit uses the browser language, a saved choice takes priority, and `/zh/` addresses are always Chinese. Write each language naturally instead of translating word for word, and mark Latin names on Chinese pages with `lang="en"`. Component names, code and prop types stay the same in every language. UI SDK speaks English by default, so pass names, `announcement` and `pendingAnnouncement` in the language of the page.

## Examples to keep

Patterns for actions, fields, settings, status, content states and dialogs, including replies, validation and the share sheet; note, article and collection specimens; the reading and interface comparison; code blocks; and the essay, resume and report documents with A4 print styles.
