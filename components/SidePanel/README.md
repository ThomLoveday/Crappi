# SidePanel

A panel that opens beside a list to show or edit one record without leaving the list.

- Use it when people work through a queue: they can see the list and the record together, which is often the design question worth testing ("do they need the full page?").
- `eyebrow` is the record type or number above the title; `title` is the record's name.
- Put Details, forms or a Tabs view in the body; `actions` sit in a footer that stays visible while the body scrolls.
- Escape closes it (`onClose`); pass `onClose={null}` to hide the close cross. It doesn't trap focus, because the list behind stays usable. If the panel must be dealt with before anything else, use a Dialog instead.

The consumer provides `title` and children, and optionally `eyebrow`, `actions`, `onClose`, `width` and `height`.
