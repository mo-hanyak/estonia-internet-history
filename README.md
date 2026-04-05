# Estonia: History of the Internet

A multi-page static website documenting Estonia's internet history from the integration of computing in schools to the world's first major state-level cyber attack.

## Overview

This website was built as a final project for a Web Development module. It covers Estonia's digital journey through six dedicated pages, using a colour scheme inspired by the Estonian flag (blue, black, and white).

## Pages

- Overview
- Cybersecurity
- Economy
- Impact
- Conclusion
- References

## Features

- **JSON-driven content** — page content is stored in a single JSON file and rendered dynamically via JavaScript, reducing code duplication across pages
- **Responsive design** — fixed vertical sidebar nav on desktop; collapses to a hamburger menu on mobile via CSS media queries
- **Accessibility** — all images include descriptive alt text for screen reader support
- **Estonian flag theme** — blue, black, and white colour scheme throughout

## Tech stack

`HTML5` `CSS3` `JavaScript` `JSON`

## Running locally

```bash
# clone the repo
git clone https://github.com/your-username/estonia-internet-history

# open index.html in your browser
open index.html
```

No build tools or dependencies required — it's fully static.

## What I learned

- Using JavaScript to dynamically load content from JSON
- Implementing responsive layouts with CSS media queries and a collapsible mobile nav
- Debugging file path and script loading issues via browser dev tools
- Applying accessibility best practices such as alt text from the ground up