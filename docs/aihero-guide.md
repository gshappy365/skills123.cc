# AI Hero handbook snapshot

`site/guides/aihero-handbook/` — static snapshot from `~/WorkBuddy/aihero-handbook`
(2026-11-14), published at `/guides/aihero-handbook/`. Source is not a Git checkout.

**Copyright (judgmental):** English text from https://www.aihero.dev/ has no open
license. This is a noncommercial Chinese translation archive with per-page「原文」
links. Rights: Matt Pocock / AI Hero. Take down if the site becomes commercial or
on rights-holder objection. See guide `SOURCE-README.md` and `docs/guide-publishing.md`.

**Rebuild:** archived in `docs/aihero-handbook-source/` (+ `source-sha256.txt`,
lockfile). Content crawl inputs live outside the repo under the WorkBuddy craft
tree. The archived Astro tree has no `content/` directory. The published docs
tree is generated from the committed snapshot with
`node scripts/generate-aihero-handbook-docs.mjs`, then checked with
`node scripts/check-aihero-guide.mjs`. That generator also merges the same-task
pages named in `docs/aihero-handbook-ia.md`. Rebuild search and counts with
`node scripts/generate-aihero-handbook-docs.mjs --rebuild-search`. A full
generate already runs that rebuild. The rebuild writes a short page index into
`#site-search-index` and one full-text row per live docs page into
`search-sections.json`. Stub and removal pages stay out of both indexes.
Tests: `tests/aihero-guide.test.mjs`.
The rewrite contract is `docs/aihero-handbook-ia.md`.

Count rule: run `node scripts/inventory-aihero-handbook.mjs`. `topicCount` is
the printed `topicCount`. `articleCount` is the printed `articleHrefCount`. The
script has no `articleCount` line. `guides.json`, the handbook home, the
Skills123 topic row, and the tests use those two printed numbers.
