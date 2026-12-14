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
pages named in `docs/aihero-handbook-ia.md`. Tests: `tests/aihero-guide.test.mjs`.
The rewrite contract is `docs/aihero-handbook-ia.md`.
