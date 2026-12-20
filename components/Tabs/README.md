# Tabs

Switches between views of the same thing, with a hand-drawn underline on the active tab.

- Use tabs only for parallel views of one record ("Details", "Documents", "History"), not for steps in a process. Steps are a sequence; show them with StepMarker or as separate screens.
- `items` are strings, or `{ label, content }` to render the panel. Arrow keys move between tabs.
- Uncontrolled by default; pass `active` and `onChange` to drive it from a prototype.

The consumer provides `items`, and optionally `active`, `defaultActive` and `onChange`.
