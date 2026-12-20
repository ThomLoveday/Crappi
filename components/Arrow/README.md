# Arrow

A hand-drawn arrow for connecting screens in a flow, or pointing an annotation at what it is about.

- Solid for the main path; `dashed` for alternative or exception paths ("if declined").
- `direction` is right (default), down, left or up; `length` in px.
- `label` is a short condition in the handwritten face. Labels belong on branches, not on every arrow.

The consumer provides `direction`, `length` and optionally `label` and `dashed`.
