# StepMarker

A hand-drawn numbered circle for sequencing a workflow: on screens laid side by side, on parts of a screen, or inside an Annotation.

- Number the steps of the workflow under review in the order a person goes through them. The numbers give the session a shared language ("at step 3, ...").
- **solid** (default) for steps in the current flow; **outline** for future, optional or out-of-scope steps.
- `label` is a short verb-led name for the step.
- StepMarker is the presenter's layer. When the product itself shows progress through a task, use Stepper, which uses the interface font so the two can't be confused.

The consumer provides `n` and optionally `label` and `variant`.
