# Package Workspace & Skill Relationship Graph

## Sub-features

- **Package header & metadata**: displays `#package-name`, install command (`.package-install-row code`), and optional tutorial link (e.g. `PStack 新手教程`).
- **Direction filter bar (`#group-filters`) & live search (`#skill-search`)**: filters `.skill-row` entries by direction and query while keeping a deterministic selected skill (`.skill-row.is-selected`).
- **Detail panel (`.workspace-detail`)**: shows selected skill title (`h2`), summary (`.detail-summary`), relationships (`.relationship-row`), and reading link (`.reading-link`); behaves as a slide-over drawer (`.workspace-detail.is-open`, closed via `#detail-close`) on mobile (`390x844`).
- **Relationship graph (`?view=graph`)**: renders `#skill-graph` containing `svg.skill-graph-svg`, `.skill-graph-direction` bands, and interactive `.skill-graph-chip` nodes covering every skill in the package regardless of directory filters.

## How to get to it (user POV)

Click any package row from `/` (e.g. `/packages/pstack/`, `/packages/development/`, `/packages/waza/`, `/packages/investment-research/`) or open a deep link with `?skill=<id>` or `?view=graph`. Filter by direction buttons, search by Chinese or English keyword, toggle `关系图` / `目录`, or tap a skill row on mobile to open and close the detail drawer.

## Driving it with Playwright

```bash
# PStack direction filtering (asserts 8 visible .skill-row items for "质量与验证")
node scripts/verify-site.mjs --scenario pstack-filter --out /tmp/verify-ws --name pstack-filter

# PStack graph view (asserts svg.skill-graph-svg visible & 51 .skill-graph-chip nodes)
node scripts/verify-site.mjs --scenario pstack-graph --out /tmp/verify-ws --name pstack-graph

# Development mobile detail drawer (asserts .workspace-detail.is-open & zero overflow)
node scripts/verify-site.mjs --scenario dev-drawer --out /tmp/verify-ws --name dev-drawer
```

Key stable selectors:
- `#package-name`, `#group-filters button`, `#skill-search`
- `.skill-row`, `.skill-row.is-selected`, `[data-skill-id="<id>"]`
- `.workspace-detail`, `.workspace-detail.is-open`, `.workspace-detail h2`, `#detail-close`
- `#skill-graph`, `svg.skill-graph-svg`, `.skill-graph-direction`, `.skill-graph-chip`, `.skill-graph-chip.is-selected`

Observable end states:
- `/packages/pstack/` loads `51` `.skill-row` entries; clicking `"质量与验证"` narrows to `8`.
- `/packages/pstack/?view=graph` renders `svg.skill-graph-svg` with `51` `.skill-graph-chip` nodes.
- `/packages/development/` on `390x844` opens `.workspace-detail.is-open` on row click with `overflow === false`, and `#detail-close` closes it without losing scroll position or `.skill-row.is-selected`.

## Gotchas

- `view=graph` must always map the entire package (`CONTEXT.md` invariant) and must not be shrunk by directory search or direction filters.
- URL query state (`?skill=`, `?view=graph`) must round-trip cleanly across `page.goBack()` / `page.goForward()` and full-reading return links (`#returnToWorkspace`).
- Selecting a skill on mobile deep links (`?skill=serenity-skill`) opens `.workspace-detail.is-open` immediately on load.
