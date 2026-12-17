# AI Workbench 5-Layer Architecture

## Sub-features

- **5-layer vertical stack (`/workbench/`)**: renders `5` `.workbench-layer` sections joined by `4` `.workbench-connector` flow indicators (with `4` `.workbench-inferred` labels on inferred flows) and `#workbench-unmapped` empty when all active items are mapped.
- **Site-content highlight toggle (`#workbench-site-toggle`)**: toggles `aria-pressed="true"` and `.workbench-stack.is-site-only` to dim nodes lacking `.has-site` and emphasize nodes with on-site packages or guides.
- **Anchor deep links (`#<layer-id>`, `#node-<id>`)**: marks the matching layer or node with `.is-target`; malformed hashes like `#%` degrade gracefully without `.workbench-load-error`.
- **On-site node list page (`/workbench/asset-research/`)**: lists the `5` referenced skill packages inside `#workbench-list .package-index-row` with `aria-busy="false"` once loaded.

## How to get to it (user POV)

Click `工作台架构` in the top navigation or any layer in the home page strip (`#workbench-strip`) to open `/workbench/`. Toggle `突出站内已有内容` (`#workbench-site-toggle`), or click `#node-asset-research .workbench-node-name` to navigate to `/workbench/asset-research/`.

## Driving it with Playwright

```bash
# Workbench 5-layer view + site-only toggle assertion
node scripts/verify-site.mjs --scenario workbench --out /tmp/verify-wb --name workbench

# Asset-research node list page (asserts 5 .package-index-row items)
node scripts/verify-site.mjs --scenario asset-research --out /tmp/verify-wb --name asset-research
```

Key stable selectors:
- `#workbench-site-toggle`, `.workbench-stack`, `.workbench-stack.is-site-only`
- `.workbench-layer`, `.workbench-connector`, `.workbench-inferred`, `.workbench-node`, `.workbench-node.has-site`, `.is-target`
- `#workbench-unmapped`, `#workbench-list`, `#workbench-list .package-index-row`

Observable end states:
- `/workbench/` renders `5` `.workbench-layer` elements and `4` `.workbench-connector` elements; clicking `#workbench-site-toggle` activates `.workbench-stack.is-site-only`.
- `/workbench/asset-research/` renders `5` `#workbench-list .package-index-row` links (`/packages/wigolo/`, `/packages/last30days/`, `/packages/investment-research/`, `/packages/web-access/`, `/packages/ego-lite/`).
- `overflow === false` and `errors` is `[]` on both desktop (`1440x900`) and mobile (`390x844`).

## Gotchas

- `tests/workbench-architecture.test.mjs` and `tests/e2e/package-workspace.test.cjs` enforce exact layer ordering (Harness 编排层 at index 1, directly under 业务层; IM and Personal Agent are absent), multi-link node labels (e.g. `#node-cad`), and malformed hash resilience (`/#%`). The on-site list node is named 行研分析 and still lives at `/workbench/asset-research/`.
- `site/workbench/translation-accuracy/index.html` is a standalone evaluation page and is outside the shared-chrome refactor scope.
