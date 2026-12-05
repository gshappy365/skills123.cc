# PStack tutorial snapshot

`site/guides/pstack/` — build of https://github.com/nevertoday/xxd-pstack at
`535cc373fd9e7e45622d4502b2efa4c4f04822dd` with
`SITE_URL=https://skills123.cc BASE_PATH=/guides/pstack/ npm run build`.
Preserved lockfile: `docs/pstack-source/package-lock.json`. Node 24.15.0 + `npm ci`.
After generate: remove any standalone `sync();` after `X.init(document)`, copy
`LICENSE`, re-insert host ← Skills123 link and bump `site.css?v=` (post-build).
Separate from the Cursor plugin snapshot in the PStack *package*. XXD PolyForm —
see `docs/guide-publishing.md`. Tests: `tests/pstack-guide.test.mjs`.
