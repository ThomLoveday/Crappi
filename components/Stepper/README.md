# Stepper

A connected pencil step bar showing where a person is in a multi-step task inside the product: done (ticked), current (solid) and still to come (outline, dashed line).

- This belongs to the product under review, so it uses the interface font. For numbering the steps of your walk-through, use StepMarker, which is the presenter's voice.
- `steps` are short step names, or `{ label, hint }` where the hint summarises what was entered (useful in the vertical form).
- `current` is the step the person is on, counting from 1. Steps before it show as done.
- Horizontal for three to five steps across the top of a form; `orientation="vertical"` for longer flows or a side panel.
- Ask in the session whether people need to jump back to earlier steps; if they do, that is a design decision to note, not something the bar does by itself.

The consumer provides `steps` and `current`, and optionally `orientation` and `ariaLabel`.
