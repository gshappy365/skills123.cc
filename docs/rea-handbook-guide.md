# REA tutorial snapshot

`site/guides/rea-handbook/` — snapshot of `~/WorkBuddy/rea-tutorial` (2026-11-14).
Source not a Git checkout; `SOURCE-README.md` kept. Tutorial text original; XXD
PolyForm — see `docs/guide-publishing.md`.

**Rebuild:** copy `docs/rea-handbook-source/source/`, verify manifest, copy
`package-lock.json` (may need `--registry=https://registry.npmjs.org`). Node
22.22.2: `npm ci --ignore-scripts` then
`SITE_BASE=/guides/rea-handbook SITE_URL=https://skills123.cc
SITE_TITLE_SUFFIX=" · Skills123" SITE_HOME=/ SITE_HOME_LABEL=Skills123 npm run build`
and `npm run check`. No patch; subpath via env. Tests: `tests/rea-guide.test.mjs`.
