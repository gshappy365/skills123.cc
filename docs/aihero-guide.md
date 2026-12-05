# AI Hero handbook snapshot

`site/guides/aihero-handbook/` — static snapshot from `~/WorkBuddy/aihero-handbook`
(2026-11-14), published at `/guides/aihero-handbook/`. Source is not a Git checkout.

**Copyright (judgmental):** English text from https://www.aihero.dev/ has no open
license. This is a noncommercial Chinese translation archive with per-page「原文」
links. Rights: Matt Pocock / AI Hero. Take down if the site becomes commercial or
on rights-holder objection. See guide `SOURCE-README.md` and `docs/guide-publishing.md`.

**Rebuild:** archived in `docs/aihero-handbook-source/` (+ `source-sha256.txt`,
lockfile). Content crawl inputs live outside the repo under the WorkBuddy craft
tree. Build with `SITE_BASE=/guides/aihero-handbook SITE_URL=https://skills123.cc
SITE_TITLE_SUFFIX=" · Skills123" SITE_HOME=/ SITE_HOME_LABEL=Skills123 npm run build`,
then `SITE_BASE=… npm run check`. Tests: `tests/aihero-guide.test.mjs`.
