# NavBar

The top bar of an app screen: a placeholder logo and product name, the main sections, and actions on the right.

- `items` are the real section names; `active` marks the current one with a wavy underline and `aria-current`.
- `actions` take one primary button at most, icon-only ghost buttons for search and notifications, and an Avatar for the signed-in person.
- `brand` is the product's working name, never a real logo. The logo is a drawn circle on purpose.
- `onNavigate(label)` lets a clickable prototype switch screens.

The consumer provides `brand`, `items`, `active` and optionally `actions` and `onNavigate`.
