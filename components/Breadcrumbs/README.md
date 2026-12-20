# Breadcrumbs

A trail showing where a screen sits in the tool, with each level above it as a link.

- Use the real names of the areas and records ("Referrals", "Inbox", "Mia Nguyen"). The last item is the current page and isn't a link.
- Use them in tools with three or more levels; a two-level tool rarely needs them.
- Usually placed by PageHeader via its `breadcrumbs` prop rather than on their own.

The consumer provides `items`, and optionally `onNavigate`.
