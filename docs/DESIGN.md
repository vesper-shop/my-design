# Design contract

## Identity

A personal design system with a compact, tool-like interface: near-black and paper-white neutrals, fine lines, tonal surfaces, an ice-blue action color and a small gold feline mark. The mark is also the browser and home-screen icon. Social cards show the mark, the site name and the page heading on warm paper.

The tone is precise, curious and slightly playful. The interface reads like a well-made tool: dense but uncrowded, sans-led headings, hairline dividers and grouped token grids. Avoid ornamental motifs, pink-led palettes, heavy shadows and decorative gradients beyond the hero's faint grid and accent wash.

Use continuous chapters to organize the examples. Keep the palette, typography and sidebar controls consistent with this system’s identity.

## Sources of truth

| Concern                                      | File                                                      |
| -------------------------------------------- | --------------------------------------------------------- |
| Physical colors                              | `src/styles/palette.css`                                  |
| Semantic roles, type scale, shape and motion | `src/styles/tokens.css`                                   |
| Bundled fonts                                | `src/styles/fonts.css`                                    |
| Shared components                            | `src/styles/global.css`                                   |
| Showcase layout and controls                 | `src/styles/showcase.css`                                 |
| Comparison, interaction and print layouts    | `src/styles/examples.css`                                 |
| English showcase and document copy           | `src/content/showcase.json`, `src/content/documents.json` |
| Chinese translations                         | Matching `*.zh.json` files                                |

Read computed token values for displayed swatches and specifications. Do not maintain a separate numeric table in components.

## Color

| Role              | Light     | Dark      | Use                                    |
| ----------------- | --------- | --------- | -------------------------------------- |
| Primary: ice blue | `#2D5BD0` | `#8DB3FF` | Primary actions, links, keyboard focus |
| Secondary: gold   | `#8A5A00` | `#F0B54A` | Occasional secondary emphasis          |
| Detail: matcha    | `#46702A` | `#9FD07C` | Occasional everyday accents            |
| Page              | `#FCFCFD` | `#0B0C0F` | Paper white / near-black               |
| Muted surface     | `#F3F4F6` | `#15171B` | Panels, cards and sidebar tint         |
| Border            | `#E3E5E9` | `#24272D` | Hairlines and outlines                 |
| Strong border     | `#B9BDC6` | `#3C4049` | Defined boundaries                     |
| Secondary text    | `#5F6470` | `#8D939E` | Supporting text                        |
| Primary text      | `#15171C` | `#ECEEF2` | Body and headings                      |

The neutral system has **six roles in three tiers: surfaces, boundaries and text**. It is a neutral gray family from paper white to near-black, not an invented ten-step neutral scale. Dark mode is the reference appearance; light mode mirrors its structure. Status colors retain their own success, warning and error roles; always accompany them with words or recognizable symbols.

Keep most surfaces neutral. Gold and matcha support ice blue rather than acting as competing primary colors. Light and dark modes share component structure and semantic names.

## Typography

| Role  | Family     | Usage                                    |
| ----- | ---------- | ---------------------------------------- |
| Sans  | Geist      | Headings, interface and everyday text    |
| Serif | Lora       | Long-form reading, essays and quotations |
| Mono  | Geist Mono | Code, values, labels and metadata        |

These three Latin fonts are bundled locally. Chinese sans text uses the system fallback chain; serif text falls back to Songti SC, Noto Serif SC and Source Han Serif SC. JetBrains Mono is a mono fallback, not a bundled font. Do not describe fallback fonts as guaranteed to be installed.

| Size role              | Desktop | Up to 720px |
| ---------------------- | ------- | ----------- |
| Display                | 56px    | 40px        |
| Section heading        | 24px    | 22px        |
| Card heading           | 16px    | 16px        |
| Interface/body         | 14px    | 14px        |
| Reading                | 16px    | 16px        |
| Supporting text / code | 13px    | 13px        |
| Caption                | 12px    | 12px        |

Values above describe the default root size; use rem tokens so browser font preferences can scale them. Body line height is 1.6 (1.7 for Chinese), reading 1.75, headings 1.3 and display 1.05. Headings use Geist at weight 600 with slight negative tracking. Use weights 400, 500 and 600. Avoid heavy or synthetic bold and negative tracking on Chinese headings. Eyebrows and labels use Geist Mono in sentence case.

The A/B study uses identical content and palette: A is serif-led and spacious; B is sans-led and compact. These are contextual layouts, not separate themes.

## Layout and density

- Use a fixed 248px tinted sidebar and a continuous content column with a maximum width of 1120px. The current page link is a raised surface; chapter links hang from a hairline rail. The sidebar links to the design system and its chapter index. Fit the sidebar within the viewport without an independent scroll area or clipped controls. Tighten spacing at heights from 641px to 800px. At widths up to 960px or heights up to 640px use compact top navigation.
- Chapter headers show a code, title and introduction without implementation-status badges. Render only populated chapters. Use gold for the feline mark; chapter codes and actions use ice blue.
- Keep nine numbered chapters: specimens, principles, color, typography, structure, motion, components, usage and decisions.
- The opening is a bordered panel with a faint grid and accent wash, containing the name, a concise description and a hairline-divided grid of primary, neutral and font definitions.
- Show three specimen previews across on desktop and stack them on narrow screens. Use compact padding; do not inflate preview heights to create empty space.
- Present principles as a two-column numbered grid divided by hairlines, collapsing to one column on narrow screens.
- Separate chapters with a fine rule and a deliberate pause. Avoid stacking large top padding, bottom padding and margins around the same boundary.
- Keep forms, replies and extra states in the component chapter's disclosure. Document samples open from compact links.
- Use consistent radii: 4/6/8/10/14px for progressively larger surfaces. Full rounding is reserved for pills, circular controls and badges.
- Prefer hairlines and tonal steps to shadows. Shadow tokens combine a faint ring with a soft drop; use them for raised controls, popovers and dialogs.

## Controls and accessibility

The sidebar footer contains a language button and one theme action, both with medium radii. On narrow screens they sit beside the brand above the two page links. Desktop targets are 34px, touch targets 36px; general example actions remain 44px.

Use Lucide icons with readable localized names, hover/focus hints and visible keyboard focus. Language is shown as a short text label beside its icon. Keep labels, validation and outcomes in visible text. Content links may use text.

Respect the system reduced-motion setting. Provide skip navigation, a localized navigation landmark and an explicit current-page state. Use thin semantic-colored scrollbars, with system colors in forced-colors mode.

Theme and locale preferences persist locally. Use the first supported browser language on first visit, falling back to English. Saved manual choices take priority over browser preferences; explicit `/zh/` routes remain Chinese. Keep document language metadata synchronized with locale. Demonstration comments are session-local; form examples do not send data to a backend.

Motion tokens are 100/180/320ms. Use short feedback, ease out on entry and ease in on exit. Theme changes suppress intermediate color transitions.

## Required examples and validation

Preserve notes, essays, collections, A/B typography, named code blocks, validated fields, replies, deletion confirmation, share sheet, loading, empty, error/retry and long-title states. Provide essay, resume and report documents with A4 print styles; final pagination depends on browser settings.

Automated tests check semantic token boundaries, token references, locale structure and selected text contrast pairs in both themes. They do not prove complete accessibility or visual fidelity. Review keyboard use, both languages, narrow layouts and print pagination separately when the relevant browser tooling is available.
