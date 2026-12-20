# Choice

A single pencil checkbox (`type="checkbox"`, the default) or radio (`type="radio"`) with its label.

- In forms, use ChoiceGroup instead: it gives the question a label in the same style as text fields, so every question looks the same. Use Choice on its own only outside forms, such as a filter or a settings toggle.
- Checkboxes for independent yes/no items; radios for one choice from a short, visible set. Give radios in a group the same `name` and wrap them in an element with `role="radiogroup"` and an `aria-label`.
- Labels are statements the person agrees to, in plain words.
- `disabled` dashes the box and mutes the label; say why nearby.

The consumer provides `label` (or children); `checked`, `defaultChecked`, `name`, `value` and `onChange` pass through.
