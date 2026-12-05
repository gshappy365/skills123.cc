# teamai-cli tutorial snapshot

`site/guides/teamai-cli/` — snapshot of `~/WorkBuddy/teamai-cli-tutorial`
(2026-11-14). Source not a Git checkout. Documents `Tencent/teamai-cli` (CLI
0.30.0, MIT) from public docs. XXD PolyForm — see `docs/guide-publishing.md`.

**Rebuild:** copy `docs/teamai-cli-source/source/`, verify manifest, regenerate
pages with `python3 tools/build_content.py`, copy `package-lock.json`. Node
22.22.2: `npm ci --ignore-scripts` then
`SITE_BASE=/guides/teamai-cli SITE_URL=https://skills123.cc
SITE_TITLE_SUFFIX=" · Skills123" SITE_HOME=/ SITE_HOME_LABEL=Skills123 npm run build`
and `npm run check`. Tests: `tests/teamai-guide.test.mjs`.
