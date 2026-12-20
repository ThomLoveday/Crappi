# Crappi

**[See every component](https://thomloveday.github.io/crappi)** · [Download](https://github.com/ThomLoveday/crappi/releases/latest) · [Crappi Hand font](https://github.com/ThomLoveday/crappi-hand)

## Using it

Download the latest release, or clone this repository, and add this to an HTML page:

```html
<html data-theme="paper">
<link rel="stylesheet" href="crappi.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
```

Every component is on `window.Crappi` (for example `Crappi.Button`), built for React 18. Each file in `examples/` is a complete page to copy from, and each folder in `components/` has a README on when and how to use that component. `tokens.json` holds the design tokens; `crappi.css` is the same tokens as CSS variables. `components/index.d.ts` describes every component's props.

Crappi Hand is included. The Caveat font, used only for facilitator annotations, loads from Google Fonts, and React loads from unpkg, so the examples need an internet connection.

## Licence

Free to use however you like: the code and documentation are under the [MIT licence](LICENSE). The Crappi Hand font in `fonts/` is under the [SIL Open Font License 1.1](fonts/OFL.txt).

---

A greyscale, hand-drawn design system for prototypes that are meant to be argued with. It exists so that clients and stakeholders talk about the **workflow** and the **content**, not the colours, the logo or the pixel polish.

Use it for discovery and co-design sessions, workflow walk-throughs, early usability testing and any review where the question is "is this the right thing, in the right order, with the right words?" Switch to the client's brand or a production design system once the flow and content are agreed.

## Why it looks like this

People give feedback at the level of fidelity they are shown. A polished screen invites comments on fonts and colours and signals that decisions are already made; a sketch signals that it is cheap to change and that their input is wanted. Every choice here pushes attention towards the structure and the words:

- **No colour.** Greyscale removes brand and aesthetic debate. Emphasis comes only from weight (ink fill versus outline), size and position.
- **Pencil outlines and handwritten type.** Graphite lines and a handwriting face read as "draft" at a glance, even when the prototype is clickable.
- **Real words, fake pictures.** Labels, headings, buttons, options and messages are written for real. Images, logos and people are placeholders, so they can't steal the conversation.

## Content fundamentals

Content is the thing under review, so it carries the fidelity the visuals don't.

- Write every label, button, heading, error and option in the words the product would actually use. "Send referral", not "Submit". "Date of birth", not "Field 3".
- Use realistic sample data: plausible names, dates, statuses and amounts in the local format (DD/MM/YYYY, $1,250.00, 10:30am).
- Use TextLines only for copy that is context, not subject (a terms block, an article body). If anyone needs to react to the words, write the words.
- Sentence case throughout. Verb-first buttons. Questions as dialog titles.
- Australian English spelling.

## Visual foundations

**Colour.** Paper (`paper`) as the page, white (`surface`) inside boxes, three greys for fills (`fill-100` to `fill-300`), two pen weights for strokes (`line`, `line-strong`), and two text tones (`ink`, `ink-muted`). `on-ink` is the only text allowed on an ink fill. All text tokens pass 4.5:1 on paper, surface, fill-100 and note; strokes pass 3:1 against paper and surface. Never add a hue. If something must stand out, make it solid ink.

**Type.** Crappi Hand, made from Thom's own handwriting, for everything in the interface (`--font-hand`). It ships with the system as `fonts/CrappiHand-Regular.woff2`. Caveat is the facilitator's voice in annotations, arrow labels and step numbers (`--font-note`) and loads from Google Fonts. Crappi Hand covers English plus the accented letters for Western and Central European languages (French, Spanish, German, Italian, Portuguese, the Nordic languages including Icelandic, Polish, Czech, Slovak, Hungarian, Romanian, Turkish, Croatian and the Baltic languages) and te reo Māori macrons (ā ē ī ō ū), curly quotes, currency (£ € ¢ ¥), maths signs, arrows and ✓ ✗ ★ for annotating flows, with kerning built in; Patrick Hand stays next in the stack so anything it lacks still looks handwritten. Crappi Hand has a small x-height (it runs about 10% smaller than Patrick Hand at the same size), so 20px (`body`) is the floor for running copy and 16px (`small`) the floor for anything. Hierarchy comes from size and space. Form questions (`question`) sit one step above their answers at 22px and are drawn with a slightly heavier pen line so the question reads apart from its answers; there is no bold, because a browser-thickened Crappi Hand turns blobby.

**Lines.** Everything is drawn in graphite pencil with clean lines: one line per edge with softly uneven corners, and a fine grain so it reads as pencil on paper. Squiggles and arrows also bend very slightly so they never look ruled. The effect comes from one SVG filter applied to outlines only, so text stays crisp. Pencil weights are `stroke-thin` (tags, notes), `stroke` (the default) and `stroke-bold` (dialogs, error fields); `line-strong` is the graphite.

**Space.** An 8px rhythm (`space-1` 4px up to `space-8` 64px). Generous gaps help: they keep sketches readable and leave room for annotations in the margins.

**Depth.** One shadow, `shadow-sketch`: flat, offset, no blur, only for things that float above the page (dialogs). Nothing else casts a shadow.

## Components

All live in `components/bundle.js` as `window.Crappi` and need React 18 on the page.

| Group | Components | Use for |
| --- | --- | --- |
| Actions | Button, ActionMenu | primary, secondary and ghost actions; menus of more actions |
| Forms | TextField, Select, ChoiceGroup, Choice | inputs, dropdowns, checkbox and radio questions; every question shares one layout |
| Layout | Card, SideNav, PageHeader, BrowserFrame | grouping one record; the left menu, page title band and browser window of a B2B tool |
| Content | ImagePlaceholder, TextLines, Table, Tag, Avatar, Icon | stand-ins for media and copy, records, statuses, people, generic icons |
| Navigation | NavBar, Breadcrumbs, Tabs, Stepper | website chrome, where you are, parallel views, progress through a task |
| Overlays | Dialog, SidePanel | confirmations and interruptions; a record beside its list |
| Lists | FilterBar, Table, Pagination | search, filters and bulk actions; rows with selection, sorting and row menus; paging |
| Records | Details, EmptyState | a record's facts as label and value; what shows when there is nothing yet |
| Review | Annotation, StepMarker, Arrow | the facilitator's layer: numbered steps, notes and flow connectors |

For B2B tools, a typical screen is BrowserFrame around SideNav plus a main area holding PageHeader, FilterBar and Table, with a SidePanel opening on the selected row. That covers the list, record and edit flow most workflows run through.

The Review group is what makes this a workflow tool rather than a wireframe kit. Lay screens out left to right in the order a person moves through them, number them with StepMarker (not Stepper, which is part of the product), join them with Arrows (dashed for exception paths, with a short condition as the label), and pin open questions beside the relevant part with numbered Annotations.

## Iconography and imagery

Icons are a small, fixed set of about 40 generic pencil icons (Icon), for the places real products always use one: search, notifications, menus, close, back, add, edit, delete, attachments, dates. They're drawn on a 24px grid in the same graphite line and grain as everything else, and inherit the text colour.

- Every icon comes with words: a visible label, or an accessible name when it stands alone.
- Icon-only buttons only for the universally known ones: search, close, menu, bell, more and back.
- No decorative icons in headings, cards or lists. If a step needs an icon to make sense, write the words.
- Don't mix in another icon set; add missing icons to this one in the same style.

Images, maps, charts and video are always ImagePlaceholder with a label saying what would go there. Logos are a drawn circle plus the product's working name. People are Avatars with initials or an outline, never photos.

## Accessibility

Contrast is checked for every text and stroke token on the surfaces they are meant for, including through the pencil grain. Every interactive element shows a dashed ink focus outline offset 4px, and text fields and dropdowns show it on the whole box. High-contrast (forced colours) mode keeps every state visible: chosen radios and checkboxes, the current step, selected rows, the current page and the active menu item. Dialogs move focus in, keep Tab inside and close on Escape; menus work with arrow keys and Escape. Placeholders carry accessible names (ImagePlaceholder's label, TextLines announced as placeholder text), and annotations are marked as notes rather than landmarks. Keep body copy at 20px or larger. Components are checked with axe against WCAG 2.2 AA.

## Do and don't

- **Do** keep one primary button per screen.
- **Do** build every form question from TextField, Select or ChoiceGroup, so questions look the same whatever the answer type.
- **Do** show error and empty states when the rule behind them is worth discussing.
- **Do** number steps and annotations so the session has a shared reference.
- **Don't** add colour, photos, real logos or decorative icons.
- **Don't** use TextLines for anything the client should read.
- **Don't** use bold or a second interface typeface for emphasis; use size, position or solid ink.

## Questions to ask before building with this system

When an agent builds a prototype with this system, ask the person these first, once:

1. Which workflow should the prototype walk through, and where does it start and end?
2. Who is the person doing the work in this flow (their role), and what device are they on?
