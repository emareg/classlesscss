# Tests

```bash
npm install
npx playwright install chromium   # once

npm test               # lint + Chromium desktop and mobile
npm run test:docker    # Chromium, Firefox, WebKit, mobile Chrome and Safari (needs Docker)
npm run screenshots    # same, and save every page to screenshots/<browser>/<css>/
npx playwright show-report
```

## What is checked

| Step | Checks |
|------|--------|
| `lint:structure` | line budget, numbered table of contents, list of feature blocks, each block deletable on its own |
| `lint:css` | unknown properties, values, units, selectors; no style/formatting rules |
| `lint:html` | validity of all HTML pages in `docs/` |
| `pages.spec.js` | every page with full and tiny CSS: stylesheet loads, no missing files or script errors, no text, image or control cut off horizontally |
| `content.spec.js` | content which must not disappear |

External requests are blocked, so the tests run offline (after installation).

After adding, renaming or removing a CSS block on purpose: `node tests/css-structure.js --update`.
The line budgets are in `css-structure.json`.

The deletability check is static: it proves that removing a block leaves valid CSS,
not that the remaining blocks look the same.

## Release: cdnjs links

`docs/index.html` and the Readme show cdnjs links with SRI hashes. cdnjs publishes the files of
each git tag unchanged, so the hashes are checked against the local files (current version) or the
file in the git tag (older versions, e.g. `v1.1`). Minified `.min.css` files are made by cdnjs; their
hashes are checked against the cdnjs API (needs internet).

```bash
npm run sri       # check all cdnjs links
npm run sri:fix   # update hashes that can be computed locally, as the last step before tagging
```

## Visual regression (optional)

Pixel baselines depend on fonts and platform, so they are created locally and not committed.
Run before and after a CSS change:

```bash
VISUAL=1 tests/docker.sh --update-snapshots   # before: create baselines
VISUAL=1 tests/docker.sh                      # after: compare
```

## Test pages

`docs/tests/generated/` contains real generator output from the sources in `src/`,
linked to the stylesheet. Open `docs/tests/index.html` to browse them.
Regenerate with `npm run generate` (all) or `tests/generate.sh hugo` (one).
This needs pandoc, node, uv and Docker (Jekyll); versions are pinned in `generate.sh`,
except pandoc, which is taken from your system.

Hugo, Eleventy, Jekyll, MkDocs and nbconvert use a minimal page template
(`<main><article>`), not one of their themes. Pandoc, Docutils and Asciidoctor use their
default templates; Sphinx uses its `basic` theme without its stylesheets.

## Browser coverage

Playwright WebKit is close to, but not the same as, Safari on macOS/iOS; mobile projects
are emulations. Edge shares Chromium's engine. IE11 is not covered.
