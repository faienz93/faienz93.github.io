# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Antonio Faienza's personal portfolio: a static single-page site based on the Start Bootstrap "Resume" theme (Bootstrap 4.3, jQuery, Font Awesome 5). GitHub Pages serves the root of `master` at https://faienz93.github.io/. Pages does not run the gulp build, so whatever is committed on `master` is what goes live.

## Commands

Checked on Node 22.

```bash
npm ci
npm start             # full build, then BrowserSync on port 3000 with live reload
npm run build         # vendor + css + js
npx gulp css          # scss/ -> css/resume.css and css/resume.min.css
npx gulp js           # js/resume.js -> js/resume.min.js
npx gulp vendor       # deletes vendor/ and recreates it from node_modules
```

There are no tests and no linter: `.travis.yml` calls `npm test`, but that script does not exist.

HTML-only changes need no build; open `index.html` in a browser.

## Things to know

- **Build output is committed.** `index.html` loads `css/resume.min.css`, `js/resume.min.js` and files in `vendor/`. After editing `scss/` or `js/resume.js`, run the matching gulp task and commit the generated files too. Never edit `css/` or `vendor/` by hand.
- **`npm start` and `npm run build` also rebuild `vendor/`** from `node_modules`, so a dependency bump only reaches the site once the rebuilt `vendor/` is committed. The `css` and `js` tasks also update the year in the banner comment.
- **Keep jQuery on 3.x.** Bootstrap 4 does not support jQuery 4.
- **Sass `@import` deprecation warnings are expected.** `scss/` still uses `@import`, `darken()` and `lighten()`; the last two are gone in Sass 2, so stay on `sass` 1.x until they are migrated.
- **All site content is in `index.html`.** Each section's `id` matches a link in `#sideNav`, which drives both smooth scrolling and scrollspy, so change the two together. A portfolio project has two parts: a tile in `#portfolio` and a separate `#portfolioModalN` near the end of the file, with images `img/portfolio/NN-logo-small.png` (tile) and `NN-logo.png` (modal).
- **The contact form posts directly to Formspree** through its `action` attribute. `js/contact_me.js` is commented out in `index.html`, and `mail/*.php` is leftover from the theme (Pages cannot run PHP). `jqBootstrapValidation.js` is loaded, but only `contact_me.js` calls it.
- **`autobeauty/privacy-policy.html`** is the privacy policy of a separate Android app, AutoBeauty. It is standalone, in Italian, and uses none of the site's CSS or JS. Keep its URL stable, since it may be linked from outside this repository.
- **`OLDASSET/`** holds assets from an older version of the site and is not referenced by the current pages.
