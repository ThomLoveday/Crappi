# TextLines

Squiggled lines that stand in for body copy which is not under review.

- Use them for the parts of a screen that are context, not the subject: terms and conditions, a news feed, an article body.
- Never use them for labels, buttons, headings or anything the client must react to. If the words matter, write the words.
- `lines` sets how many; the last line runs short. `widths` takes percentages per line. `heading` draws one thick line for a placeholder heading. `seed` varies the wobble so neighbouring blocks don't match.

The consumer provides `lines`, and optionally `widths`, `heading`, `seed` and `width`.
