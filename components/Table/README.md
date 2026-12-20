# Table

A pencil box holding rows of records, with optional row selection, sortable columns, a row action menu and paging underneath.

- Columns are the real field names; rows hold realistic sample data, never "Lorem" or "Item 1". Three to six rows shows the pattern.
- `selectable` adds a checkbox column with select-all. Selected rows are shaded; drive a FilterBar's bulk mode from `onSelectionChange`.
- Columns can be `{ label, sortable, align }`. `sort` (`{ column, direction }`) marks the sorted column with an arrow and tells screen readers; unsorted sortable columns show a neutral double arrow. Call `onSort` to change it.
- `rowActions` adds a "…" ActionMenu to each row, named after the row's first cell.
- `pagination` takes Pagination's props and puts it under the rows.
- `selected` (a row index) shades one row without checkboxes, for showing which record the next screen opens; screen readers hear "(selected)".
- `emptyState` takes an EmptyState to show when `rows` is empty.

The consumer provides `columns` and `rows`, and optionally `selectable`, `defaultSelectedRows`, `selectedRows`, `onSelectionChange`, `sort`, `onSort`, `rowActions`, `pagination`, `selected`, `caption` and `emptyState`.
