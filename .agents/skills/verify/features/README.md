# Verification Feature Map

This directory maps the user-facing surfaces of `skills123.cc` that `scripts/verify-site.mjs` and `npm run test:e2e` verify.

| Feature | Primary Routes | Map File |
| --- | --- | --- |
| Home directory & global search | `/` | [home-directory.md](./home-directory.md) |
| Package workspace & relation graph | `/packages/pstack/`, `/packages/development/`, `/packages/waza/`, `/packages/investment-research/` | [package-workspace.md](./package-workspace.md) |
| AI workbench 7-layer architecture | `/workbench/`, `/workbench/asset-research/` | [workbench-architecture.md](./workbench-architecture.md) |
| Shopify handbook | `/guides/shopify-handbook/` | [shopify-handbook.md](./shopify-handbook.md) |
| AI Hero handbook | `/guides/aihero-handbook/` | [aihero-handbook.md](./aihero-handbook.md) |

Out of scope for the core site refactor (verified separately by their own unit/build tests): the standalone topic guides under `site/guides/**` except the Shopify handbook and the AI Hero handbook, standalone skill reading pages, `site/workbench/translation-accuracy/index.html`, and root legacy `index.html`.
