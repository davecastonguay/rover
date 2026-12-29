# JellyRover

The website with everything needed to build JellyRover, a father-and-son robotics rover, version by version.

Live site: https://davecastonguay.github.io/rover/

## What's where

| Path | What it is |
|---|---|
| `docs/` | The build book for the version being built now (V1). One page per topic and per build stage. Each stage page has the same parts: You need, Try it in the simulator, Build it, Read the code, Check. |
| `docs/_data/` | The data behind the tables: `parts.js` (shopping list), `wiring.js`, `stages.js`, and `version.js` (the version name). |
| `docs/_drawings/` | The SVG drawings. |
| `versioned_docs/` | Frozen build books of finished versions (created when a version is released). |
| `firmware/v1/JellyRover/` | The Arduino sketch. Open this folder in the Arduino IDE. The site shows this exact file. |
| `sim/` | The Wokwi simulator: the full V1 circuit (`diagram.json`), the fake motor chip, and `sim/lessons/` with one lesson per electronics stage. See `sim/README.md`. |
| `blog/` | The build journal. One folder per entry, with its photos. |
| `src/pages/evolution.mdx` | The version timeline. |
| `src/siteMenu.js` | The one site menu: the sidebar and the phone menu are both built from it, so add a new page here. |
| `static/book/*.html` | Redirects from pages that were merged into longer ones, so old links still work. |
| `src/components/` | Tick boxes, parts list, wiring table and progress page. Ticks are saved in the browser. |

## Run it on your computer

```sh
npm install      # once
npm start        # opens http://localhost:3000/rover/ and reloads as you edit
npm run build    # the same check the website deploy runs
```

## Write a journal entry

Create `blog/YYYY-MM-DD-short-name/index.md`:

```md
---
title: Stage 5, motors on the bench
authors: [dave]
tags: [v1, electronics]
---

What we did, what we measured (counts per turn, current), what went wrong.

{/* truncate */}

![The motor test on the bench](./bench.jpg)
```

Put the photos in the same folder. Authors are in `blog/authors.yml` and tags in `blog/tags.yml`. Add your co-builder there.

## Release a version and start the next one

When V1 passes its last stage:

1. Freeze the V1 book: `npm run docusaurus docs:version 1`.
   This copies `docs/` to `versioned_docs/version-1/`, including its data, drawings and the firmware link.
2. In `docusaurus.config.js`, under `docs.versions`, set the labels:
   `current: {label: 'V1.1 (building)'}` and `'1': {label: 'V1'}`.
3. Start the next version (V1.1 comes next, see the roadmap) in `docs/`:
   - `docs/_data/version.js`: set `VERSION = 'v1.1'` so progress ticks start fresh.
   - Copy `firmware/v1/` to `firmware/v1_1/`, and change the import path in `docs/firmware.mdx`.
   - Rewrite `docs/changes.md` as "What's new in V1.1": every change and why.
   - Update the parts, wiring, stages and drawings.
4. Update `src/pages/evolution.mdx` and add a journal entry with a photo.
5. Tag the release in git: `git tag v1`.

## Deploy

Every push to `develop` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).
One-time setup: on GitHub, go to **Settings › Pages** and set **Source** to **GitHub Actions**.
