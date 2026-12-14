# AI Hero handbook

The AI Hero handbook is the committed snapshot under `site/guides/aihero-handbook/`. The rewrite contract lives in `docs/aihero-handbook-ia.md`. This pull request leaves handbook HTML unchanged. Later pull requests move live pages under `/guides/aihero-handbook/docs/`, leave 200 stubs at the old URLs, merge same-task pages, and remove the Sandcastle module.

## Sub-features

- **Handbook home (`/guides/aihero-handbook/`)**: renders the current handbook home and the left `#site-nav`.
- **Article (`/guides/aihero-handbook/articles/what-is-an-agent/`)**: stays on the current URL. The left sidebar is `#site-nav`.
- **Skill (`/guides/aihero-handbook/skills/tdd/`)**: shows the skill `h1`.
- **Dictionary (`/guides/aihero-handbook/dictionary/agent/`)**: shows the dictionary `h1`. Dictionary lookups stay separate from long articles.
- **Workshop (`/guides/aihero-handbook/workshops/ai-coding-crash-course/`)**: `nav.site-toc` lists at least one heading.
- **About (`/guides/aihero-handbook/map/about/`)**: the copyright page stays on the current URL.
- **Skills123 home entry**: `/` still links `/guides/aihero-handbook/` and shows `210 篇文章`.

## How to get to it (user POV)

Open `/guides/aihero-handbook/` from the Skills123 home topic row, or open a deep handbook URL. On desktop (`1440x900`) the left sidebar stays visible on an article. On mobile (`390x844`) the handbook home does not overflow, and the article `h1` stays visible.

## Driving it with Playwright

```bash
# Current handbook home, desktop
node scripts/verify-site.mjs --route /guides/aihero-handbook/ --viewport 1440x900 --name handbook-home --out /tmp/verify-aihero

# Current handbook home, mobile overflow check
node scripts/verify-site.mjs --route /guides/aihero-handbook/ --viewport 390x844 --name handbook-home-mobile --out /tmp/verify-aihero

# Current article
node scripts/verify-site.mjs --route /guides/aihero-handbook/articles/what-is-an-agent/ --viewport 1440x900 --name handbook-article --out /tmp/verify-aihero

# Current skill page
node scripts/verify-site.mjs --route /guides/aihero-handbook/skills/tdd/ --viewport 1440x900 --name handbook-skill --out /tmp/verify-aihero

# Dictionary lookup
node scripts/verify-site.mjs --route /guides/aihero-handbook/dictionary/agent/ --viewport 1440x900 --name handbook-dict --out /tmp/verify-aihero

# Workshop page with a right table of contents
node scripts/verify-site.mjs --route /guides/aihero-handbook/workshops/ai-coding-crash-course/ --viewport 1440x900 --name handbook-workshop --out /tmp/verify-aihero

# Copyright page
node scripts/verify-site.mjs --route /guides/aihero-handbook/map/about/ --viewport 1440x900 --name handbook-about --out /tmp/verify-aihero
```

Key stable selectors:

- `#site-nav`, `.xxd-sidebar__item`
- `nav.site-toc`, `.xxd-toc`
- `main h1`

Observable end states:

- `/guides/aihero-handbook/` at `1440x900` shows the current handbook home and `report.json` has `"errors": []`.
- `/guides/aihero-handbook/` at `390x844` has `"overflow": false`.
- `/guides/aihero-handbook/articles/what-is-an-agent/` stays on that URL and shows `#site-nav`.
- `/guides/aihero-handbook/skills/tdd/` shows the skill `h1`.
- `/guides/aihero-handbook/dictionary/agent/` shows the dictionary `h1`.
- `/guides/aihero-handbook/workshops/ai-coding-crash-course/` shows `nav.site-toc` with at least one heading.
- `/guides/aihero-handbook/map/about/` stays on that URL.
- `/` still contains `href="/guides/aihero-handbook/"` and shows `210 篇文章`.

## Gotchas

- ah-1 does not move URLs. A live check opens the current path and expects that path to stay.
- The local static server returns HTTP 200 for every current `index.html`.
- Handbook counts come from `node scripts/inventory-aihero-handbook.mjs`. Keep the homepage copy `210 篇文章` until ah-4 rewrites counts from that script.
- Sandcastle pages still exist in this snapshot. Later pull requests remove the module and leave a removal page at each old Sandcastle URL.
- Other guides under `site/guides/**` stay out of this feature map, except the Shopify handbook and this AI Hero handbook.
