# Home Directory & Global Search

## Sub-features

- **Grouped skill package directory**: renders active packages grouped under `开发` and `研究` (`.package-index-group`, `.package-index-row`), excluding archived packages (`status: archived`).
- **Global search (`#catalogue-query`)**: searches across packages, owned skills (with `归属 · <package>`), topic guide entrypoints (`.guide-result`), and workbench architecture nodes (`.workbench-result`), syncing `?q=` in browser history.
- **Workbench architecture strip (`#workbench-strip`)**: renders 7 clickable layer summaries (`.workbench-strip > li`) linking directly to `/workbench/#<layer-id>`.
- **Topic guides index (`#topic-guides`)**: lists the 13 topic guide entry rows (`.topic-guide-row`) with `<small>13 个专题</small>`.

## How to get to it (user POV)

Open `/` in a desktop (`1440x900`) or mobile (`390x844`) browser. Type a keyword or `/command` in `#catalogue-query` to filter into `#catalogue-results`, click a result to open its package workspace or guide, and use browser Back to restore `?q=`.

## Driving it with Playwright

```bash
# Desktop + mobile render, overflow & typography audit
node scripts/verify-site.mjs --route / --out /tmp/verify-home

# Single-viewport checks
node scripts/verify-site.mjs --scenario home-desktop --out /tmp/verify-home --name home-desktop
node scripts/verify-site.mjs --scenario home-mobile --out /tmp/verify-home --name home-mobile
```

Key stable selectors:
- `#catalogue-query`, `#catalogue-results`, `#result-count`, `#clear-catalogue-search`
- `.catalogue-result.skill-result`, `.catalogue-result.guide-result`, `.workbench-result`
- `#workbench-strip`, `.workbench-strip > li`
- `#package-group-index`, `.package-index-group`, `.package-index-row`
- `#topic-guides`, `.topic-guide-row`

Observable end states:
- `overflow === false` at both `1440x900` and `390x844`.
- `errors` is `[]`.
- Searching `"prototype"` yields `2` `.catalogue-result.skill-result` rows (`Mattpocock 技能包` and `PStack 工程技能包`).
- Searching `"grok build"` hides `#workbench-strip` and renders `.workbench-result[href="/workbench/#node-grok-build"]`.

## Gotchas

- `tests/` asserts `#topic-guides`, `<small>13 个专题</small>`, and exact guide links (e.g. `a[href="/guides/pstack/"]`, `.topic-guide-row[href="/guides/craft-anything/"]`) on `site/index.html`.
- `workbench.json` loads independently from `catalog.json`; package rows must render even if `workbench.json` is delayed.
- Archived packages must never appear in `.package-index-row` or global search results.
