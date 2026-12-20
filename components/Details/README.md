# Details

A record's facts as label and value pairs ("Referred by: Dr Patel").

- One column (the default) puts labels beside values with light rules between rows; use it in panels and narrow cards. `columns={2}` stacks each label over its value in a two-column grid for wide detail pages.
- Empty values show "Not provided" in muted text rather than a blank, so missing information is visible and can be discussed. Change the words with `emptyText`.
- Values can hold Tags, links or small buttons.

The consumer provides `items` (`{ label, value }`), and optionally `columns` and `emptyText`.
