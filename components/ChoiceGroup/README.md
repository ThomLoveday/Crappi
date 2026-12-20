# ChoiceGroup

A checkbox or radio question laid out exactly like a TextField or Select: the question as a label above, the answers below, then a hint or error line.

- Use it for every checkbox or radio question in a form, so all questions look the same whatever the response type: same question label (22px, heavier pen line) at the same size and position, same hint and error treatment, same spacing to the next question (space-4).
- `type="radio"` for one answer from a short, visible set; `checkbox` (the default) for "select all that apply". Say which in the hint when it isn't obvious.
- `options` take strings or `{ value, label, disabled }`. `defaultValue` is one value for radios, an array for checkboxes.
- `inline` lays two or three short answers side by side (Yes, No, Unsure).
- `error` thickens the boxes and replaces the hint, as on text fields.
- A single consent checkbox is still a question: give it a label ("Consent") so it lines up with the rest of the form.

The consumer provides `label` and `options`, and optionally `type`, `defaultValue`, `hint`, `error`, `inline`, `name` and `onChange`.
