# BrowserFrame

A sketched browser window (three dots and an address bar) to put a screen in, so clients read it as a web page straight away.

- Wrap whole screens in it for sessions and flow boards; components on their own don't need it.
- `url` is a plausible address for the screen; it changes as the flow moves on, which helps people follow where they are.
- The body lays children out in a row, so SideNav plus a `main` area drops straight in.
- The frame is decoration: it is hidden from screen readers.

The consumer provides children, and optionally `url`, `width` and `height`.
