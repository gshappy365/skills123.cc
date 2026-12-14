# AI Hero handbook

The AI Hero handbook is the committed snapshot under `site/guides/aihero-handbook/`. The rewrite contract lives in `docs/aihero-handbook-ia.md`. Live pages sit under `/guides/aihero-handbook/docs/`. Old URLs stay 200 stubs that name the new address. Same-task pages merge. Sandcastle URLs are removal pages. Search and published counts come from the live docs tree and `node scripts/inventory-aihero-handbook.mjs`.

## Sub-features

- **Handbook home (`/guides/aihero-handbook/`)**: renders the docs home and the left `#site-nav`. `/guides/aihero-handbook/docs/` is the same home. Search chrome and the footer show the inventory article count. The home still shows the noncommercial archive notice.
- **Article (`/guides/aihero-handbook/docs/articles/what-is-an-agent/`)**: live article. The old `/guides/aihero-handbook/articles/what-is-an-agent/` URL is a stub that names the live URL.
- **Skill (`/guides/aihero-handbook/docs/skills/tdd/`)**: shows the skill `h1`. Search chrome still says the inventory article count.
- **Dictionary (`/guides/aihero-handbook/docs/dictionary/agent/`)**: shows the dictionary `h1`. Dictionary lookups stay separate from long articles.
- **Workshop (`/guides/aihero-handbook/docs/workshops/ai-coding-crash-course/`)**: `nav.site-toc` lists at least one heading.
- **About (`/guides/aihero-handbook/docs/map/about/`)**: the copyright page stays live under docs.
- **Skills123 home entry**: `/` still links `/guides/aihero-handbook/` and shows the inventory article count on that topic row.
- **Handbook search (`--scenario handbook-search-aihero`)**: open `/guides/aihero-handbook/`, click `#site-search`, type `Agent`, and save the result list. A live docs hit is visible.
- **Search hit (`--scenario handbook-search-aihero-hit`)**: type `Agent` and open the hit. The live docs page shows its `h1`.

## How to get to it (user POV)

Open `/guides/aihero-handbook/` from the Skills123 home topic row, or open a deep handbook URL. On desktop (`1440x900`) the left sidebar stays visible on an article. On mobile (`390x844`) the handbook home does not overflow, and the article `h1` stays visible. Search for `Agent` opens a live docs page.

## Driving it with Playwright

```bash
# Current handbook home, desktop
node scripts/verify-site.mjs --route /guides/aihero-handbook/ --viewport 1440x900 --name handbook-home --out /tmp/verify-aihero

# Current handbook home, mobile overflow check
node scripts/verify-site.mjs --route /guides/aihero-handbook/ --viewport 390x844 --name handbook-home-mobile --out /tmp/verify-aihero

# Live article
node scripts/verify-site.mjs --route /guides/aihero-handbook/docs/articles/what-is-an-agent/ --viewport 1440x900 --name handbook-article --out /tmp/verify-aihero

# Old article stub
node scripts/verify-site.mjs --route /guides/aihero-handbook/articles/what-is-an-agent/ --viewport 1440x900 --name handbook-stub --out /tmp/verify-aihero

# Live skill page
node scripts/verify-site.mjs --route /guides/aihero-handbook/docs/skills/tdd/ --viewport 1440x900 --name handbook-skill --out /tmp/verify-aihero

# Dictionary lookup
node scripts/verify-site.mjs --route /guides/aihero-handbook/docs/dictionary/agent/ --viewport 1440x900 --name handbook-dict --out /tmp/verify-aihero

# Workshop page with a right table of contents
node scripts/verify-site.mjs --route /guides/aihero-handbook/docs/workshops/ai-coding-crash-course/ --viewport 1440x900 --name handbook-workshop --out /tmp/verify-aihero

# Copyright page
node scripts/verify-site.mjs --route /guides/aihero-handbook/docs/map/about/ --viewport 1440x900 --name handbook-about --out /tmp/verify-aihero

# Handbook search for Agent
node scripts/verify-site.mjs --scenario handbook-search-aihero --out /tmp/verify-aihero

# Handbook search for Agent opens the live docs hit
node scripts/verify-site.mjs --scenario handbook-search-aihero-hit --out /tmp/verify-aihero
```

Key stable selectors:

- `#site-nav`, `.xxd-sidebar__item`
- `nav.site-toc`, `.xxd-toc`
- `#site-search`
- `main h1`

Observable end states:

- `/guides/aihero-handbook/` at `1440x900` shows the handbook home, the topic sidebar, the inventory article count, and `report.json` has `"errors": []`.
- `/guides/aihero-handbook/` at `390x844` has `"overflow": false`.
- `/guides/aihero-handbook/articles/what-is-an-agent/` is a stub that names `/guides/aihero-handbook/docs/articles/what-is-an-agent/`.
- `/guides/aihero-handbook/docs/skills/tdd/` shows the skill `h1` and search chrome with the inventory article count.
- `/guides/aihero-handbook/docs/dictionary/agent/` shows the dictionary `h1`.
- `/guides/aihero-handbook/docs/workshops/ai-coding-crash-course/` shows `nav.site-toc` with at least one heading.
- `/guides/aihero-handbook/docs/map/about/` shows the copyright notice.
- `/` still contains `href="/guides/aihero-handbook/"` and shows the inventory article count.
- `--scenario handbook-search-aihero` opens the handbook search palette and lists a live `Agent` hit.
- `--scenario handbook-search-aihero-hit` opens a live `/guides/aihero-handbook/docs/` page and the `h1` is visible.

## Gotchas

- Drive handbook search with `--scenario handbook-search-aihero` and `--scenario handbook-search-aihero-hit`.
- The local static server returns HTTP 200 for every current `index.html`, including stubs and Sandcastle removal pages.
- Handbook counts come from `node scripts/inventory-aihero-handbook.mjs`. `articleCount` is the printed `articleHrefCount`. `topicCount` is the printed `topicCount`. Rebuild with `node scripts/generate-aihero-handbook-docs.mjs --rebuild-search`.
- Sandcastle pages are removal pages. Search must not open them.
- Other guides under `site/guides/**` stay out of this feature map, except the Shopify handbook and this AI Hero handbook.
