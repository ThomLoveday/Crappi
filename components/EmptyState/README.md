# EmptyState

What a list or area shows when there is nothing in it: an icon, a short title, a sentence on why, and the next step.

- Write two kinds: first use ("No referrals yet": say what will appear and how to add one) and no results ("No referrals match": suggest changing the search or clearing filters).
- One action, or two at most. The empty state is often where a workflow's real start point gets discussed, so show it in sessions.
- `boxed={false}` drops the dashed box when it sits inside a card or table.

The consumer provides `title`, and optionally `icon`, `message`, `actions`, `boxed` and `headingLevel`.
