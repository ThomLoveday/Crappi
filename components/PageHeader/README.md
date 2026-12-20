# PageHeader

The band at the top of a screen: breadcrumbs, the page title with optional status tags, a one-line description, and the page's main actions on the right, finished with a pencil rule.

- One per screen. The title is the screen's real name; the description says what the screen is for in plain words.
- `actions`: one primary button at most, for the thing the page exists for; put the rest in an ActionMenu ("Export").
- `tags` show the record's status beside the title on detail screens ("Urgent", "Awaiting triage").

The consumer provides `title`, and optionally `breadcrumbs`, `description`, `tags`, `actions` and `onNavigate`.
