# TextField

A labelled, hand-drawn input for anything the person types, with an optional hint or error line.

- Always give a `label` in the words the form would really use; the label is content under review.
- `hint` sits under the box in ink-muted. Use it for format help ("DD/MM/YYYY").
- `error` replaces the hint, thickens the outline to stroke-bold and prefixes "!". Show errors in a prototype when the validation rule itself is up for discussion.
- `icon` puts a leading icon inside the box (search, calendar, mail, phone, lock). It's decoration for recognition only; the label still does the work.
- `multiline` gives a textarea; `rows` sets its height.

The consumer provides `label`, and `placeholder`, `defaultValue` or `value`; other input attributes pass through.
