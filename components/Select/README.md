# Select

A hand-drawn dropdown that opens the browser's native list, so it works in clickable prototypes.

- `options` takes strings or `{ value, label }` objects. List the real options: the option set is often what the client needs to react to.
- `placeholder` adds a disabled first option and shows it until something is chosen.
- `error` replaces the hint and thickens the outline, exactly as on TextField.
- If there are more than about seven options or people need to compare them, show them as a ChoiceGroup of radios instead.

The consumer provides `label` and `options`; `value`, `defaultValue` and `onChange` pass through.
