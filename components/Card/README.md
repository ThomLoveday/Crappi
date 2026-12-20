# Card

A hand-drawn box that groups one thing: a record, a summary, a choice, a step.

- `title` is optional; use the real heading the screen would show.
- `footer` takes the card's actions, right-aligned. Small buttons only.
- Put real content where the content is what's being reviewed. Use TextLines inside a card only for content that isn't under discussion.
- Cards sit on paper with space-5 between them. Don't nest a card in a card; use a heading and a divider instead.

The consumer provides children, and optionally `title`, `footer` and `width`.
