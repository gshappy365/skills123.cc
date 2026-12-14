# Shopify handbook

The Shopify handbook is the committed snapshot under `site/guides/shopify-handbook/`. The rewrite contract lives in `docs/shopify-handbook-ia.md`. hb-2 moved live pages under `/guides/shopify-handbook/docs/` and left stubs at the old URLs. Later PRs merge pages and add search scenarios.

## Sub-features

- **Handbook home (`/guides/shopify-handbook/`)**: renders the docs home. `/guides/shopify-handbook/docs/` is the same home. Cards and `从零开始学` open category listings, not the home.
- **Category listings**: `/guides/shopify-handbook/docs/basic/`, `/docs/advanced/`, `/docs/liquid/`, `/docs/tools/`, and `/docs/topics/` are the live listings. Old `/basic/`, `/advanced/`, `/liquid/`, `/tools/`, and `/topics/` URLs are stubs.
- **Topic overview (`/guides/shopify-handbook/docs/themes/`)**: lists theme articles, including `choose-a-theme` once. The old `/topics/themes/` URL is a stub. Old theme-choice URLs and retired hb-2 article URLs such as `/guides/shopify-handbook/docs/getting-started/how-to-choose-shopify-theme/` stub to `/guides/shopify-handbook/docs/themes/choose-a-theme/` and a heading id. The sidebar lists `选主题` once, under 主题与店铺设计.
- **Article chrome**: `/guides/shopify-handbook/docs/getting-started/register-your-store/` shows `#site-nav` on the left and `nav.site-toc` on the right. The middle breadcrumb opens `/guides/shopify-handbook/docs/getting-started/`.
- **Liquid article (`/guides/shopify-handbook/docs/theme-dev/getting-started/`)**: live Liquid intro. The sidebar lists it once, under 主题开发与 Liquid. The old `/liquid/getting-started/` URL is a stub.
- **About article (`/guides/shopify-handbook/docs/site/about/`)**: live about page. The old `/about/` URL is a stub.
- **Old URL stubs**: a stub such as `/guides/shopify-handbook/basic/` returns HTTP 200, prints the old URL and the new URL, and links to the new URL. Local verify saves the stub, then opens the target named by the stub. Retired hb-2 article URLs keep the same stub shape and name the merged page plus heading.
- **Skills123 home entry**: `/` still links `/guides/shopify-handbook/`. The topic row shows the handbook `articleCount` from `guides.json`.
- **Handbook search (`--scenario handbook-search`)**: open `/guides/shopify-handbook/`, click `#site-search`, type `注册`, and save the result list.
- **Merged theme search (`--scenario handbook-search-theme`)**: type `选主题` and open the hit. The merged page `/guides/shopify-handbook/docs/themes/choose-a-theme/` shows its `h1`.

## How to get to it (user POV)

Open `/guides/shopify-handbook/` from the Skills123 home topic row, or open a deep handbook URL. From the home, `Shopify 基础教程` opens `/guides/shopify-handbook/docs/basic/`. An old category URL shows the stub, then the listing. On desktop (`1440x900`) the left sidebar and the right table of contents stay visible on an article. On mobile (`390x844`) the article `h1` stays visible.

## Driving it with Playwright

```bash
# Current handbook home, desktop
node scripts/verify-site.mjs --route /guides/shopify-handbook/ --viewport 1440x900 --name handbook-home --out /tmp/verify-handbook

# Current handbook home, mobile overflow check
node scripts/verify-site.mjs --route /guides/shopify-handbook/ --viewport 390x844 --name handbook-home-mobile --out /tmp/verify-handbook

# Category listing opened from the home card
node scripts/verify-site.mjs --route /guides/shopify-handbook/docs/basic/ --viewport 1440x900 --name handbook-basic --out /tmp/verify-handbook

# Current registration article
node scripts/verify-site.mjs --route /guides/shopify-handbook/docs/getting-started/register-your-store/ --viewport 1440x900 --name handbook-article --out /tmp/verify-handbook

# Liquid intro
node scripts/verify-site.mjs --route /guides/shopify-handbook/docs/theme-dev/getting-started/ --viewport 1440x900 --name handbook-liquid --out /tmp/verify-handbook

# Old category stub, then open the printed new URL
node scripts/verify-site.mjs --route /guides/shopify-handbook/basic/ --viewport 1440x900 --name handbook-basic-stub --out /tmp/verify-handbook

# Handbook search for 注册
node scripts/verify-site.mjs --scenario handbook-search --out /tmp/verify-handbook

# Handbook search for 选主题 opens the merged theme page
node scripts/verify-site.mjs --scenario handbook-search-theme --out /tmp/verify-handbook
```

Key stable selectors:

- `#site-nav`, `.xxd-sidebar`, `.xxd-sidebar__item`
- `nav.site-toc`, `.xxd-toc`
- `#site-search`
- `.sh-home`, `.sh-chip`, `.sh-cat`
- `.sh-stub`
- `main#main h1`, `.xxd-prose`

Observable end states:

- `/guides/shopify-handbook/` at `1440x900` shows the handbook home and `report.json` has `"errors": []`. The category cards do not link back to `/guides/shopify-handbook/` or `/guides/shopify-handbook/docs/`.
- `/guides/shopify-handbook/` at `390x844` has `"overflow": false`.
- `/guides/shopify-handbook/docs/basic/` lists basic tutorials.
- `/guides/shopify-handbook/docs/getting-started/register-your-store/` at `1440x900` shows `#site-nav` and `nav.site-toc`. Sidebar article links show the article title, not `Shopify 独立站手册`.
- `/guides/shopify-handbook/docs/theme-dev/getting-started/` opens 主题开发与 Liquid and lists Liquid 快速入门 once.
- `/guides/shopify-handbook/basic/` prints `/guides/shopify-handbook/docs/basic/` and links there.
- `/` still contains `href="/guides/shopify-handbook/"`. The Shopify topic row shows the inventory article count.
- `--scenario handbook-search` opens the handbook search palette and lists a `注册` hit.
- `--scenario handbook-search-theme` opens `/guides/shopify-handbook/docs/themes/choose-a-theme/` and the merged `h1` is visible.

## Gotchas

- Drive handbook search with `--scenario handbook-search` and `--scenario handbook-search-theme`.
- The local static server returns HTTP 200 for every current `index.html`, including stubs. A live check saves the stub page, then opens the target URL that the stub names.
- Handbook counts come from `node scripts/inventory-shopify-handbook.mjs` and the count rule in `docs/shopify-handbook-guide.md`.
- Other guides under `site/guides/**` stay out of this feature map.
