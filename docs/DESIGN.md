# Design contract

## Identity

A personal design system with a quiet, tool-like interface: warm neutrals, small corners, one solid button, and ice blue for focus and selection. Shapes, density and page layout match the component library in the author's `my-memos`; the colors are this site's own. The author's avatar is the brand mark, the browser icon and the picture on social cards, as on the author's other sites.

The site has two areas, and content belongs to one of them:

- The design guide at `/` holds values and the rules for using them. A working example belongs there only when it shows a rule. Do not list components, variants or props in it.
- The component library at `/components/` shows every component with its examples, usage and props. It follows the guide and adds no rules of its own.

Every element has to carry information. Do not add eyebrow labels, chapter numbers, slogans, gradients, glows or decorative panels. Say a thing once: a title names the object, a button names the action, and a description adds what the title does not say.

## Sources of truth

| Concern                                     | File                                                                   |
| ------------------------------------------- | ---------------------------------------------------------------------- |
| Physical colors                             | `src/styles/palette.css`                                               |
| Semantic roles, type, shape and motion      | `src/styles/tokens.css`                                                |
| Bundled fonts and their fallback metrics    | `src/styles/fonts.css`                                                 |
| Base elements, shared classes, theme reveal | `src/styles/global.css`                                                |
| Components                                  | `src/components/ui/`, `src/styles/components.css`                      |
| Component list, usage code and prop types   | `src/content/library.ts`                                               |
| Component examples                          | `src/demos/`                                                           |
| Sidebar and page layout                     | `src/styles/showcase.css`                                              |
| Comparison, comments, printable documents   | `src/styles/examples.css`                                              |
| English copy                                | `showcase.json`, `components.json`, `documents.json` in `src/content/` |
| Chinese copy                                | Matching `*.zh.json` files                                             |

The site reads displayed values from computed tokens. Do not keep a second table of numbers in components or in this file.

## Color

- Light is the default and does not follow the system. The sidebar control switches to dark and the choice is saved. Documents always print light.
- Neutrals are warm in both themes. Avoid blue-tinted grays and deep blue.
- Cards, fields and popups use the surface color inside a border. Muted fills tracks, hovered rows and code.
- The main button, switched-on controls, the current tab and sent messages use the text color as a solid fill or line.
- Ice blue marks keyboard focus, selected text and highlighted code lines. It is not a button or link color.
- Green, ochre and red name a status. Beside a status icon the message stays in the text color; an alert or a status badge tints the whole shape. A destructive button has red text and a red outline.
- Text meets 4.5:1 on background, surface, muted and the status tints. The focus ring meets 3:1.

## Typography

| Role  | Family     | Use                               |
| ----- | ---------- | --------------------------------- |
| Sans  | Geist      | Headings, interface and body text |
| Serif | Lora       | Articles and quotations           |
| Mono  | Geist Mono | Code, tokens and values           |

The three Latin fonts are bundled. Chinese uses system fonts, so do not promise a specific one. `Geist Fallback` and `Lora Fallback` adjust local fonts to the metrics of the web fonts; measure them again when a font changes.

- Spacing sets the hierarchy: 4–8px inside a group, 20–24px between groups, more above a heading than below it. If that is not enough, change one of size, weight, color or a line.
- Choose the typeface and size, then the line length, then the line height.
- `--measure` limits running text: `65ch` for English and `40ic` for Chinese. Set it on one container so that a title and its text share an edge.
- Larger type is set tighter. English titles also tighten their tracking; Chinese titles do not.
- Weights are 400, 500 and 600.
- Titles use `text-wrap: balance` and paragraphs use `pretty`. Join a number and its unit with a non-breaking space.
- Inline code is `0.92em`. Numbers that change or line up use tabular figures.
- Chinese pages turn on `text-autospace`; code turns it off. Quotations are italic in English and upright in Chinese.

## Layout

- The guide has two groups of chapters. Foundations hold the values: principles, color, typography, spacing and shape, motion. In use shows them applied: patterns, specimens, usage.
- The library has five groups of components: actions, forms, feedback, display, navigation. Its overview frames the first example of each. A component page sets its examples directly on the page, aligned left under small gray labels, then a line, the props and the usage.
- The sidebar is 216px wide: the brand, a switch between the two areas, the links of the current area and a footer. The links scroll on their own between two lines, without a scroll bar, so they keep the width of the controls above and below, and the page stays still when they reach an end. The footer holds a sun and moon segmented control and a language button, both without text, on the same gray track. At widths up to 960px or heights up to 640px the sidebar becomes a top bar with both controls beside the brand, and the guide's chapters scroll in one line.
- A pattern is one row: the rule and what to avoid on the left, one working example on the right. Typefaces use the same row.
- The content column is at most 1040px. Chapters are separated by space, not rules.
- Specimens show three across and stack from 1100px down. Other grids stack from 720px down. Wide tables scroll on their own; the page never scrolls sideways.
- Nested corners are concentric: the inner radius is the outer radius minus the padding.
- Cards have a border and the lightest shadow. The stronger ones are for the selected segment, hovered cards, popovers and dialogs.

## Controls

- One solid button per view. Other actions are outlined, or ghost when they are icons. A control that is not available is shown at half opacity.
- Controls are 36px high, and 44px on touch screens, where fields use 16px text so iOS does not zoom.
- A button with a leading icon has 4px less padding on that side.
- Icon buttons have a tooltip that is also their accessible name. Escape dismisses it.
- An error replaces the hint below its field, and focus moves to the first one.
- Popups open in the browser's top layer beside their trigger. Escape or a press outside closes them and focus returns to the trigger. A delete confirmation needs a choice.
- Dialog titles say what will happen, and both buttons name their action.
- Durations are 100, 180 and 320ms on one ease-out curve. Motion answers an action and runs once; only loading indicators repeat. All of it stops with the system's reduced-motion setting.
- Switching the theme reveals the new one in a circle from the pressed icon for 500ms. With reduced motion, or in browsers without view transitions, it changes at once.

## Languages

English is the base and the fallback. The first visit uses the browser language, a saved choice takes priority, and `/zh/` addresses are always Chinese. Write each language naturally instead of translating word for word, and mark Latin names on Chinese pages with `lang="en"`. Component names, code and prop types stay the same in every language.

## Examples to keep

Patterns for actions, fields, settings, status, content states and dialogs, including replies, validation and the share sheet; note, article and collection specimens; the reading and interface comparison; code blocks; and the essay, resume and report documents with A4 print styles.
