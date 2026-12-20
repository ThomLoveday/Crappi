# Button

A hand-drawn button for the one or two actions a screen asks the person to take.

- **primary** (ink fill): the action the screen exists for. One per screen, so reviewers can see what the step is asking of them.
- **secondary** (outline, the default): other real actions, such as Save draft or Edit.
- **ghost** (wavy underline, no box): back, cancel and low-stakes exits.
- `size="sm"` for actions inside cards and table rows.
- `disabled` draws a dashed outline. Pair it with a hint or an annotation that says why, because "why can't I do this?" is often the useful question in a review.

- `icon` adds a leading pencil icon. With no label it becomes a square icon-only button: give it an `aria-label`, and keep icon-only buttons to search, close, menu, bell, more and back.

Write labels as verb first, sentence case, the real words the product would use: "Send referral", not "Submit" or "Button".

The consumer provides the label (or `icon` plus `aria-label`) and any `onClick`; every other native button attribute passes through.
