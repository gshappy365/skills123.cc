# Shopify handbook snapshot

`site/guides/shopify-handbook/` — static Shopify 中文教程 collection from a
separately maintained Astro + XXD project. Deploy does not rebuild it.

**Rebuild** (from that source): `SITE_URL=https://skills123.cc npm run build:deploy`,
replace this guide directory with `dist/` (keep assets, xxd, CSS, search index,
favicon, 404). Strip upstream hostnames, affiliate redirects, and personal
contact during generate. After refresh: re-insert host ← Skills123 link and bump
`site-shopify.css?v=`. XXD PolyForm — see `docs/guide-publishing.md`.
Tests: `tests/shopify-guide.test.mjs` (+ `scripts/check-shopify-guide.mjs`).

Moved docs chrome regenerates with `node scripts/generate-shopify-handbook-docs.mjs`.
Rebuild search and counts with `node scripts/generate-shopify-handbook-docs.mjs --rebuild-search`.
Sidebar article labels use each article title. A label that equals the site name is discarded.

Count rule: run `node scripts/inventory-shopify-handbook.mjs`. `topicCount` is the printed `topicCount`. `articleCount` is the printed `articleHrefCount`. The script has no `articleCount` line. `guides.json`, the handbook home, the Skills123 topic row, and the tests use those two printed numbers. An upstream Astro rebuild can overwrite this snapshot.
