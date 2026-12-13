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

A later cluster merges only when the pages answer the same reader task. Liquid reference pages stay separate. Topic overviews, category listings, site pages, and full how-tos that answer a different task stay on their hb-2 URLs.

## Merge table

Each merge row names the old source URL, the new URL, and the heading id that receives that old URL. A topic with no merge cluster has one keep row.

| Topic | Source URL | New URL | Heading id |
| --- | --- | --- | --- |
| getting-started | `/guides/shopify-handbook/basic/how-to-choose-shopify-theme/` | `/guides/shopify-handbook/docs/themes/choose-a-theme/` | `choose-a-theme` |
| themes | `/guides/shopify-handbook/basic/how-to-choose-shopify-theme/` | `/guides/shopify-handbook/docs/themes/choose-a-theme/` | `choose-a-theme` |
| themes | `/guides/shopify-handbook/basic/shopify-free-vs-paid-theme-guide/` | `/guides/shopify-handbook/docs/themes/choose-a-theme/` | `free-vs-paid-theme` |
| themes | `/guides/shopify-handbook/advanced/shopify-free-theme-vs-custom-theme/` | `/guides/shopify-handbook/docs/themes/choose-a-theme/` | `free-vs-custom-theme` |
| build-service | `/guides/shopify-handbook/advanced/shopify-free-theme-vs-custom-theme/` | `/guides/shopify-handbook/docs/themes/choose-a-theme/` | `free-vs-custom-theme` |
| marketing | `/guides/shopify-handbook/advanced/email-marketing/` | `/guides/shopify-handbook/docs/marketing/email-marketing/` | `email-marketing` |
| marketing | `/guides/shopify-handbook/basic/email-marketing-setup/` | `/guides/shopify-handbook/docs/marketing/email-marketing/` | `email-marketing-setup` |
| products-orders | `/guides/shopify-handbook/basic/inventory-management-basics/` | `/guides/shopify-handbook/docs/products-orders/inventory/` | `inventory-basics` |
| products-orders | `/guides/shopify-handbook/advanced/inventory-optimization/` | `/guides/shopify-handbook/docs/products-orders/inventory/` | `inventory-optimization` |
| performance | `/guides/shopify-handbook/advanced/improving-web-performance/` | `/guides/shopify-handbook/docs/performance/web-performance/` | `improving-web-performance` |
| performance | `/guides/shopify-handbook/advanced/web-performance/` | `/guides/shopify-handbook/docs/performance/web-performance/` | `web-performance` |
| themes | `/guides/shopify-handbook/advanced/improving-web-performance/` | `/guides/shopify-handbook/docs/performance/web-performance/` | `improving-web-performance` |
| apps-api | `/guides/shopify-handbook/advanced/shopify-headless-intro/` | `/guides/shopify-handbook/docs/apps-api/headless/` | `headless-intro` |
| apps-api | `/guides/shopify-handbook/advanced/headless-commerce-architecture/` | `/guides/shopify-handbook/docs/apps-api/headless/` | `headless-architecture` |
| theme-dev | keep Liquid reference pages | each hb-2 Liquid URL | first heading on that page |
| payments | keep current how-tos | each hb-2 URL | first heading on that page |
| seo | keep current how-tos | each hb-2 URL | first heading on that page |
| conversion | keep current how-tos | each hb-2 URL | first heading on that page |
| cross-border | keep current how-tos | each hb-2 URL | first heading on that page |
| analytics | keep current how-tos | each hb-2 URL | first heading on that page |
| ai | keep current how-tos | each hb-2 URL | first heading on that page |
| operations | keep current how-tos | each hb-2 URL | first heading on that page |
| updates | keep current how-tos | each hb-2 URL | first heading on that page |

## Redirect rule

Deploy serves a committed static snapshot. Each old path keeps `index.html`. That stub page sends the browser to the new URL. Local verify uses the same files.

The local static server returns HTTP 200 for a stub page. It does not issue a 3xx status. A live check opens the stub, then opens the target URL that the stub names.

## Verify feature map

`.agents/skills/verify/features/README.md` now lists the Shopify handbook. Other guides under `site/guides/**` stay out of that map. Drive handbook routes with `node scripts/verify-site.mjs`.
