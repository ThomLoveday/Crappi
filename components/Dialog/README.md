# Dialog

A floating, heavier-stroked box with a flat pencil shadow, for confirmations and short interruptions.

- Use it where the workflow genuinely stops to ask something. A dialog in a prototype is a prompt to ask "does this need to interrupt?"
- Title as a question the person answers; actions as the two answers ("Go back", "Send referral").
- Pass `onClose={null}` to hide the close cross when the person must choose.
- Render it over a dimmed screen if you need context: a paper-coloured overlay at 70% works; never a blur.

- Keyboard: when it opens, focus moves to its first control; Tab stays inside it; Escape calls `onClose`. Pass `autoFocus={false}` for a dialog shown open on a static screen, and `modal={false}` if the page behind must stay usable (then consider a SidePanel instead).

The consumer provides `title`, children, `actions` and optionally `onClose` and `width`.
