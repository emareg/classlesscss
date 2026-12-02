# Changelog

Versions are marked by git tags; every commit after a tag belongs to the next version.


## Classless 1.2 (unreleased)

A modern refresh: built-in dark mode, a calmer look with clearer hierarchy, and new styles for dialogs and popovers. `classless.css` stays below 400 lines, `classless-tiny.css` at 80.

### Changelog

* Built-in dark mode: colors follow the system setting via `light-dark()`; `data-mode="light"` or `"dark"` forces one. Themes are chosen independently with `data-theme`, and Sepia and the new Nemesis theme have both modes.
* New typography: bold `<h1>`, semibold `<h2>`, uppercase `<h3>`/`<h4>` labels, gray `<h4>`/`<h5>`; balanced line breaks for headings and paragraphs
* Section numbers in gray without trailing dot; caption labels (*Figure 1:*, *Table 2:*, *Listing 1:*) in text color, caption text in gray
* Quieter tables: small gray headers, numbers aligned in columns, hover only on body rows
* Code blocks and quotes get a thin left border; images get small rounded corners
* Redesigned cards and `<details>`: outline ring and soft shadow, border on open details, blue marker; new `.info` class besides `.hint` and `.warn`; `.warn` stays readable in dark mode
* Buttons and selects: tinted surfaces, filled submit button; input fields with focus ring
* Tooltips, citations, `<dialog>` and `popover` share one box style; dialogs dim the page
* Tooltips appear only after hovering for 0.5s, and also on keyboard focus
* Menus, tooltips, dialogs and popovers fade in
* Navbar: translucent bar, dropdowns open with the keyboard; in Chromium the navbar returns when scrolling up
* Visible keyboard focus on all elements; elements with `hidden` stay hidden
* Side notes (`<aside>`) are shown inline on narrow screens instead of being hidden
* Fix: wide tables scroll instead of being cut off on phones
* Fix: long words and URLs wrap instead of being cut off
* Fix: images with `width` and `height` attributes keep their ratio when scaled; no gap below card images. Thanks @viinikv ([#29](https://github.com/emareg/classlesscss/pull/29))
* `classless-tiny.css`: dark mode and the new heading, table, code and image styles
* New test pages with HTML from Pandoc, Hugo, Jekyll, Eleventy, MkDocs, Sphinx, Docutils, Asciidoctor and Jupyter, plus a test pipeline (CSS structure, lint, HTML validation, Chromium/Firefox/WebKit)
* New Classless logo


## Classless 1.1

Released Sep 8, 2024 · tag `v1.1` · `a24d123`

It is time for v1.1! 🥳 It contains mostly small improvements and bug fixes over 1.0.

### Changelog

* Remove 'Open Sans' import (font instructions in README.md). Thanks @basteyy ([#18](https://github.com/emareg/classlesscss/pull/18)) and @jamietanna for reporting ([#13](https://github.com/emareg/classlesscss/issues/13))
* Set table elements to `display: table` again. Thanks @captn3m0 ([#26](https://github.com/emareg/classlesscss/pull/26))
* Fix light background in input when in dark mode. Thanks @kacirekj ([#21](https://github.com/emareg/classlesscss/issues/21))
* Fix `<button>` and `<select>` colors
* Improve padding of collapsed `<li>` elements in `<nav>`. Thanks @flibustenet ([#23](https://github.com/emareg/classlesscss/issues/23))
* Improve grid behavior
* Update Readme. Thanks @Steveveepee ([#25](https://github.com/emareg/classlesscss/pull/25))

Special thanks to @basteyy for general support!


## Classless 1.0

Released Mar 18, 2022 · tag `v1.0` · `8460717`

I think Classless.css is quite mature now, so I call it 1.0!

### Changelog

* Add `.hint` or `.warn` classes to color elements, such as cards and blockquotes
* Add `--cemphbg` color as transparent variant of `--cemph`. This ensures that `.hint` will work also in dark mode.
* Improve appearance when page is printed
* Highlight text in the link color
* Remove underline from links that have targets within the page. Underlined links indicate a redirection to another page.
* Move tooltip boxes above their label. This prevents direct clicking of links in citations on mobile devices.


## Classless 0.95

Released Aug 30, 2021 · tag `v0.95` · `238c204`

### Changelog

* Add-ons in separate files: themes (`addons/themes.css`), tab boxes (`addons/tabbox.css`), Bootstrap-like classes (`addons/bootless.css`)
* Add a highlight.js style that uses the Classless theme colors (`addons/hljs-style.css`)
* Sticky navbar items that stay visible when the navbar collapses
* Reworked tooltips
* Consistent `em`/`rem` units, fewer `!important` flags
* Remove KaTeX workaround from `classless.css`


## Classless 0.94 and earlier

Released Jun 1, 2021 · tag `v0.94` · `89aa8c8` (first release: May 2019)

### Changelog

* Theme settings with CSS variables (colors, fonts, width)
* Themes, automatic heading numbers and ornaments
* Tiny version `classless-tiny.css`
* Subfigures and listing captions; automatic numbering of figures, tables and listings
* Citations with automatic reference numbers
* Navigation bar with dropdown menus
* Tooltips via `data-tooltip`. Thanks @TimDaub ([#9](https://github.com/emareg/classlesscss/pull/9))
* Images scale without a `<figure>`. Thanks @TimDaub for reporting ([#7](https://github.com/emareg/classlesscss/issues/7))
* Helvetica as fallback font. Thanks @vat9 for reporting ([#6](https://github.com/emareg/classlesscss/issues/6))
* Fix a spurious semicolon. Thanks @ractive ([#3](https://github.com/emareg/classlesscss/pull/3))
* MIT license
