# SideNav

The left-hand menu of a B2B tool: the product's working name, its main areas grouped into sections, and the signed-in person at the bottom.

- Use it for tools people work in all day; use NavBar for websites and simple apps with a handful of pages.
- `sections` take an optional `title` and `items`; each item is a label, or `{ label, icon, count }`. `count` shows a small number badge (unread, waiting) and is read out with the label.
- `active` marks the current area with a shaded box and `aria-current`.
- `collapsed` shrinks it to icons only. Every item still has its name for screen readers and a tooltip on hover, so give every item an icon.
- `footer` holds the signed-in person (Avatar and name) or a help link.
- `onNavigate(label)` lets a clickable prototype switch screens. Pair it with BrowserFrame to show a whole screen.

The consumer provides `sections` (or `items`) and `active`, and optionally `brand`, `collapsed`, `footer`, `height`, `onNavigate` and `ariaLabel` (give each nav on a page its own).
