# ActionMenu

A button that opens a short list of actions: the "…" on a table row, or a labelled menu such as "Export".

- With no `label` it is a "…" icon button; give it an `ariaLabel` naming the thing ("Actions for Mia Nguyen"). With a `label` it is a button with a down arrow.
- `items` take `{ label, icon, disabled, onSelect }`, or `{ divider: true }`. Put risky actions last, after a divider, and follow them with a confirmation Dialog.
- Keyboard: Enter or Down opens it and moves into the list, arrows move, Escape closes it and returns to the button; clicking outside closes it.
- `defaultOpen` shows it open, for a screen in a flow where the menu is the point.

The consumer provides `items`, and optionally `label`, `ariaLabel`, `icon`, `align`, `variant`, `defaultOpen`, `open`, `onOpenChange` and `onSelect`.
