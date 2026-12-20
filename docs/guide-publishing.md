# Guide publishing (shared)

Judgmental + operational notes shared by topic-guide snapshots. Enforceable
checks live in `tests/*-guide.test.mjs` and must stay the source of truth.

## Already enforced (do not restate as soft rules)

- Only intentional host escape is `href="/"` (top-bar ← Skills123).
- No `X.init(document); sync();` (breaks PStack-derived mobile/search init).
- Canonical, search-index stamp, and in-prefix link locality.
- Archived generator inputs match `docs/<guide>-source/source-sha256.txt`
  (exclude `node_modules/`, `dist/`, `.astro/`; no volatile timestamps in generated sources).
- Guide registration in `guides.json` / home topic row / workbench placement.

## Judgmental (keep in prose)

- XXD / PolyForm Noncommercial: owner confirmed noncommercial deployment; reassess before commercial use. Tutorial MIT (when present) does not cover the UI Kit.
- AI Hero handbook: no open license on English source; noncommercial Chinese translation archive; take down if commercial or on rights-holder objection.
- Anthropic reader snapshots (`ideas-into-ai-agents`, `founders-playbook`): no open license found on the Claude resource pages; noncommercial Chinese translation archives with source links; take down if commercial or on rights-holder objection.
- Robotics 6-month roadmap (`robotics-6-months`): no open license found on the source article (公众号「火鸡兄弟 / Turkey Bro」); noncommercial Chinese archive with source link; take down if commercial or on rights-holder objection.
- Snapshots are committed build output; deploy does not rebuild guides.
