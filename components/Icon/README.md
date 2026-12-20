# Icon

A small set of generic pencil icons for the places real products always use one: search fields, notification bells, menus, close buttons, back links.

- Name by `name`: search, bell, menu, more, user, users, settings, home, close, check, plus, minus, edit, trash, filter, calendar, clock, mail, message, phone, send, attach, link, external, upload, download, file, folder, lock, view, location, star, info, alert, help, back, chevron-left, chevron-right, chevron-down, chevron-up.
- Icons inherit the text colour and sit at 24px by default (20px inside buttons and fields).
- Every icon needs words: a visible label beside it, or a `label` (or the button's `aria-label`) when it stands alone. Icon-only buttons only for the universally known ones: search, close, menu, bell, more, back.
- Never decorate: no icons in headings, cards or list items just to fill space. If a workflow step needs an icon to make sense, write the words instead.
- Need one that isn't here? Ask for it to be added in the same pencil style rather than mixing in another icon set.

Also available as props: `icon` on Button (leading icon, or icon-only with `aria-label`) and on TextField (leading icon inside the box).

The consumer provides `name`, and optionally `size`, `label` and `weight`.
