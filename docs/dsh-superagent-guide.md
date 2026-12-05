# dsh-superagent tutorial snapshot

`site/guides/dsh-superagent/` — snapshot of `~/WorkBuddy/dsh-superagent-tutorial`
(2026-11-15 refresh). Source is not a Git checkout; original README kept as
`SOURCE-README.md`. XXD PolyForm Noncommercial — see `docs/guide-publishing.md`.

**Rebuild:** copy `docs/dsh-superagent-source/source/`, verify manifest, apply
`subpath.patch`, copy preserved `package-lock.json`. Node 24.15.0:
`npm ci --ignore-scripts` then
`SITE_URL=https://skills123.cc BASE_PATH=/guides/dsh-superagent/ npm run build`.
Copy `dist/` to the guide root; keep `SOURCE-README.md`. Host link is in archived
source (not a post-build patch). Tests: `tests/dsh-superagent-guide.test.mjs`.
