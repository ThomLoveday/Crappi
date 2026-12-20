# FilterBar

The row above a list: search, filter buttons, a result count and the list's actions. When rows are selected it turns into a bulk-action bar.

- `filters` take `{ label, value }`. A filter with a value reads "Status: New" and is shaded, so active filters are clear without colour. "Clear filters" appears when any filter is set.
- `resultCount` is a short phrase ("48 referrals") and is announced when it changes.
- `selectedCount` switches the bar to bulk mode: the count, `bulkActions` (two or three buttons) and "Clear selection". Drive it from Table's `onSelectionChange`.
- Keep filters to the three or four people actually use; the rest can sit behind a "More filters" button.

The consumer provides `filters`, and optionally `searchPlaceholder`, `searchLabel`, `resultCount`, `actions`, `selectedCount`, `bulkActions`, `onClearFilters` and `onClearSelection`.
