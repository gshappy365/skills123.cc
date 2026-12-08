# Good First Issue tutorial snapshot

`site/guides/gfi-handbook/` is a self-contained static tutorial (38 pages)
built on 2026-11-30 and published at
<https://skills123.cc/guides/gfi-handbook/>. It is an original Chinese
beginner tutorial for [Good First Issue](https://www.goodfirstissue.org/)
(goodfirstissue.org) — the site that indexes beginner-friendly GitHub issues.
The tutorial targets people making their first open source contribution.

Facts were verified against the site's public pages on 2026-11-30: the home
page (English and `/zh`), the Issues browse page, the Categories page, and the
official Contributor Guide (English and Chinese). Numbers change daily; the
tutorial says so and points readers at the live site. The Advanced Filters
page could not be fetched (bot protection), so the tutorial only quotes the
official descriptions of it. Sources and limits are recorded in the guide's
`SOURCE-README.md`.

The generator is a zero-dependency Node script archived in
`gfi-handbook-source/source/` (`tools/content.mjs` holds all pages and nav,
`tools/build.mjs` renders the shell, both search indexes and the internal-link
check) and identified by `gfi-handbook-source/source-sha256.txt`; only
manifest entries are archived. Rebuild by copying `source/` next to the repo
checkout and running `node tools/build.mjs --check` with Node 22+.

The tutorial text is original. The UI Kit in `xxd/` is not: its unmodified
`xxd/LICENSE` carries PolyForm Noncommercial 1.0.0 and both required notices
(copyright attribution, and that commercial use needs a separate license).
This deployment is noncommercial; reassess before any commercial use or
further redistribution, since the UI Kit license is not covered by the
tutorial text.

The guide is registered in `site/assets/data/guides.json` and in the home
topic row (topic count 9 → 10), and referenced from the workbench business
layer (`good-first-issue` node). `tests/gfi-guide.test.mjs` guards entry
links, the license headers, canonical/search-index stamping under the guide
prefix, cross-guide brand leakage, and the archived-source manifest.
