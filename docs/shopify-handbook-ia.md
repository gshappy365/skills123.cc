# Shopify handbook rewrite contract

Later pull requests restyle `site/guides/shopify-handbook/` as a docs site. This contract pins the current snapshot and the rewrite rules. This pull request leaves handbook HTML, CSS, and article files unchanged.

Regenerate the counts with `node scripts/inventory-shopify-handbook.mjs`. The script reads the committed snapshot and prints topic slugs, article hrefs, heading counts, and current URLs.

## Measured snapshot

The snapshot has 16 directories under `topics/*/`. Each directory with `index.html` is one topic slug. `topics/index.html` is the topic listing. It is not a topic slug.

The handbook home currently says `17 个专题`. Keep that homepage copy until hb-4 rewrites the counts from the inventory script.

The inventory script currently prints 16 topic slugs and 203 `index.html` paths. Article hrefs are the current handbook URLs for every `index.html` except the handbook home. Heading counts come from the `main` element of each current page.

The 16 topic slugs are:

- `ai`
- `analytics`
- `apps-api`
- `build-service`
- `conversion`
- `cross-border`
- `getting-started`
- `marketing`
- `operations`
- `payments`
- `performance`
- `products-orders`
- `seo`
- `theme-dev`
- `themes`
- `updates`

## Merge rule

Merge pages that answer the same reader task.

Keep a page when it is a full how-to or a Liquid reference page.

The first merge cluster is:

- `basic/how-to-choose-shopify-theme/`
- `basic/shopify-free-vs-paid-theme-guide/`
- `advanced/shopify-free-theme-vs-custom-theme/`

hb-3 writes the full merge table.

## Redirect rule

Deploy serves a committed static snapshot. Each old path keeps `index.html`. That stub page sends the browser to the new URL. Local verify uses the same files.

The local static server returns HTTP 200 for a stub page. It does not issue a 3xx status. A live check opens the stub, then opens the target URL that the stub names.

## Verify feature map

`.agents/skills/verify/features/README.md` now lists the Shopify handbook. Other guides under `site/guides/**` stay out of that map. Drive handbook routes with `node scripts/verify-site.mjs`.
