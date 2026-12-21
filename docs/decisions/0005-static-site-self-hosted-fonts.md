# 0005 – Static site with self-hosted fonts and data-driven notices

- **Status:** assumption
- **Date:** 2026-12-21

## Context
The owner wants a notice-board landing page on GitHub Pages, deployed from `main`, and states "no tracking" on the page.

## Decision
Plain HTML, CSS and ES modules without a build step. Notices and tools come from `assets/projects.js` and are rendered by pure functions. Fonts are stored in `assets/fonts/` instead of loading from Google.

## Rationale
No build keeps deploy-from-branch working. One data file makes adding a project a one-entry change. Self-hosting avoids sending visitors' IP addresses to Google.

## Alternatives
- Hard-coded HTML per notice: no JavaScript needed, but data lives in markup.
- Static site generator or GitHub Actions build: more moving parts for six cards.
