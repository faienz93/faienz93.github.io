# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Antonio Faienza's personal portfolio: a static single page in Italian. GitHub Pages serves the root of `master` at https://faienz93.github.io/, so whatever is committed on `master` is what goes live.

## Commands

The page has no build step, no JavaScript and no dependencies. To preview it, serve the root (opening the file directly blocks the font preload):

```bash
python3 -m http.server 3000
```

There are no tests and no linter: `.travis.yml` calls `npm test`, but that script does not exist.

## Things to know

- **The page is `index.html` plus `site/`.** `site/site.css` is written by hand; `site/fonts/` and `site/img/` hold its font and images. The favicon is still `img/profile_logo.png`.
- **Light and dark themes** follow the system setting through the CSS variables at the top of `site/site.css`.
- **`site/img/anteprima.png`** is the link preview (Open Graph): a 1200x630 screenshot of the page. Redo it when the first screen changes.
- **The AutoBeauty screenshots** (`site/img/autobeauty-*.webp`) show example data, and the page says so.
- **The contact form posts directly to Formspree** through its `action` attribute. Validation is the browser's own.
- **`autobeauty/privacy-policy.html`** is the privacy policy of the AutoBeauty Android app. It is standalone and in Italian. Keep its URL stable, since the Play Store listing points to it.
- **Leftovers from the previous Bootstrap theme**, not used by the page: `css/`, `js/`, `scss/`, `vendor/`, `mail/`, `download/`, `OLDASSET/`, `gulpfile.js`, `package.json`, and everything in `img/` except the favicon.
