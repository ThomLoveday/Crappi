# Pagination

Page controls under a list: "Showing 11–20 of 48" on the left, previous, page numbers and next on the right.

- Long runs of pages collapse with "…" around the current page.
- `itemLabel` names what is being counted ("referrals"), so the summary reads naturally.
- Usually placed by Table via its `pagination` prop. Uncontrolled by default; pass `page` and `onChange` to drive it.
- Consider whether the workflow needs paging at all: for work queues, "load more" or a smaller filtered list is often better, and that is a good question for the session.

The consumer provides `pageCount`, and optionally `page`, `defaultPage`, `total`, `pageSize`, `itemLabel` and `onChange`.
