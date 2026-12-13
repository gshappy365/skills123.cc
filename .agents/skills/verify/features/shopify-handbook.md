# Shopify handbook

The Shopify handbook is the committed snapshot under `site/guides/shopify-handbook/`. The rewrite contract lives in `docs/shopify-handbook-ia.md`. Later PRs move URLs, merge pages, and add search scenarios.

## Sub-features

- **Handbook home (`/guides/shopify-handbook/`)**: renders the current `.sh-home` page with the topic chips and the `← Skills123` host escape.
- **Topic listing (`/guides/shopify-handbook/topics/`)**: lists the 16 topic pages under `topics/*/`.
- **Topic overview (`/guides/shopify-handbook/topics/themes/`)**: lists theme articles, including `how-to-choose-shopify-theme`.
- **Article chrome**: a current article such as `/guides/shopify-handbook/basic/shopify-registration/` shows `#site-nav` on the left and `nav.site-toc` on the right.
- **Liquid article (`/guides/shopify-handbook/liquid/getting-started/`)**: stays on the current URL while the snapshot is unchanged.
- **About article (`/guides/shopify-handbook/about/`)**: returns the current about page.
- **Skills123 home entry**: `/` still links `/guides/shopify-handbook/`.

## How to get to it (user POV)

Open `/guides/shopify-handbook/` from the Skills123 home topic row, or open a deep handbook URL. On desktop (`1440x900`) the left sidebar and the right table of contents stay visible on an article. On mobile (`390x844`) the article `h1` stays visible.

## Driving it with Playwright

```bash
# Current handbook home, desktop
node scripts/verify-site.mjs --route /guides/shopify-handbook/ --viewport 1440x900 --name handbook-home --out /tmp/verify-handbook

# Current handbook home, mobile overflow check
node scripts/verify-site.mjs --route /guides/shopify-handbook/ --viewport 390x844 --name handbook-home-mobile --out /tmp/verify-handbook

# Current registration article
node scripts/verify-site.mjs --route /guides/shopify-handbook/basic/shopify-registration/ --viewport 1440x900 --name handbook-article --out /tmp/verify-handbook

# Topic listing and themes overview
node scripts/verify-site.mjs --route /guides/shopify-handbook/topics/ --viewport 1440x900 --name handbook-topics --out /tmp/verify-handbook
node scripts/verify-site.mjs --route /guides/shopify-handbook/topics/themes/ --viewport 1440x900 --name handbook-themes --out /tmp/verify-handbook
```

Key stable selectors:

- `#site-nav`, `.xxd-sidebar`, `.xxd-sidebar__item`
- `nav.site-toc`, `.xxd-toc`
- `#site-search`
- `.sh-home`, `.sh-chip`
- `main#main h1`, `.xxd-prose`

Observable end states:

- `/guides/shopify-handbook/` at `1440x900` shows the current handbook home and `report.json` has `"errors": []`.
- `/guides/shopify-handbook/` at `390x844` has `"overflow": false`.
- `/guides/shopify-handbook/basic/shopify-registration/` at `1440x900` shows `#site-nav` and `nav.site-toc`.
- `/guides/shopify-handbook/topics/` lists the topic links.
- `/guides/shopify-handbook/topics/themes/` links `how-to-choose-shopify-theme`.
- `/` still contains `href="/guides/shopify-handbook/"`.

## Gotchas

- `scripts/verify-site.mjs` has no handbook search scenario until hb-4 adds `--scenario handbook-search`.
- The local static server returns HTTP 200 for every current `index.html`. After later PRs add redirect stubs, a live check saves the stub page, then opens the target URL that the stub names.
- The handbook home currently says `17 个专题`. The inventory script currently prints 16 topic slugs. Keep the homepage copy until hb-4 rewrites the counts.
- Other guides under `site/guides/**` stay out of this feature map.
