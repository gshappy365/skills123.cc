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

Each merge row names the old source URL, the new URL, and the heading id that receives that old URL. Each keep row names the old source URL, the hb-2 URL that stays live, and the first heading id on that page.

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
| ai | `/guides/shopify-handbook/advanced/ai-customer-service/` | `/guides/shopify-handbook/docs/ai/ai-customer-service/` | `sec-1` |
| ai | `/guides/shopify-handbook/advanced/ai-hot-topics-independent-stores/` | `/guides/shopify-handbook/docs/ai/ai-hot-topics-independent-stores/` | `sec-1` |
| ai | `/guides/shopify-handbook/advanced/ai-merchant-operations-playbook/` | `/guides/shopify-handbook/docs/ai/ai-merchant-operations-playbook/` | `sec-1` |
| ai | `/guides/shopify-handbook/advanced/shopify-agentic-commerce-playbook/` | `/guides/shopify-handbook/docs/ai/shopify-agentic-commerce-playbook/` | `sec-1` |
| ai | `/guides/shopify-handbook/advanced/shopify-ucp-guide/` | `/guides/shopify-handbook/docs/ai/shopify-ucp-guide/` | `sec-1` |
| ai | `/guides/shopify-handbook/advanced/shopify-winter-2026-editions/` | `/guides/shopify-handbook/docs/ai/shopify-winter-2026-editions/` | `sec-1` |
| analytics | `/guides/shopify-handbook/advanced/advanced-analytics/` | `/guides/shopify-handbook/docs/analytics/advanced-analytics/` | `sec-1` |
| analytics | `/guides/shopify-handbook/advanced/data-driven-decision/` | `/guides/shopify-handbook/docs/analytics/data-driven-decision/` | `sec-1` |
| analytics | `/guides/shopify-handbook/advanced/predictive-analytics/` | `/guides/shopify-handbook/docs/analytics/predictive-analytics/` | `sec-1` |
| analytics | `/guides/shopify-handbook/basic/shopify-analytics-setup/` | `/guides/shopify-handbook/docs/analytics/shopify-analytics-setup/` | `sec-1` |
| apps-api | `/guides/shopify-handbook/advanced/shopify-ai-toolkit/` | `/guides/shopify-handbook/docs/apps-api/shopify-ai-toolkit/` | `sec-1` |
| apps-api | `/guides/shopify-handbook/advanced/shopify-api-advanced/` | `/guides/shopify-handbook/docs/apps-api/shopify-api-advanced/` | `sec-1` |
| apps-api | `/guides/shopify-handbook/advanced/shopify-app-audit/` | `/guides/shopify-handbook/docs/apps-api/shopify-app-audit/` | `sec-1` |
| apps-api | `/guides/shopify-handbook/advanced/shopify-app-development/` | `/guides/shopify-handbook/docs/apps-api/shopify-app-development/` | `sec-1` |
| apps-api | `/guides/shopify-handbook/advanced/shopify-checkout-extensibility-guide/` | `/guides/shopify-handbook/docs/apps-api/shopify-checkout-extensibility-guide/` | `sec-1` |
| apps-api | `/guides/shopify-handbook/advanced/shopify-discount-function-buy-gift/` | `/guides/shopify-handbook/docs/apps-api/shopify-discount-function-buy-gift/` | `sec-1` |
| apps-api | `/guides/shopify-handbook/advanced/shopify-flow-practical-automation/` | `/guides/shopify-handbook/docs/apps-api/shopify-flow-practical-automation/` | `sec-1` |
| apps-api | `/guides/shopify-handbook/advanced/shopify-line-restock-notification/` | `/guides/shopify-handbook/docs/apps-api/shopify-line-restock-notification/` | `sec-1` |
| apps-api | `/guides/shopify-handbook/advanced/shopify-scripts/` | `/guides/shopify-handbook/docs/apps-api/shopify-scripts/` | `sec-1` |
| apps-api | `/guides/shopify-handbook/advanced/shopify-webhooks-guide/` | `/guides/shopify-handbook/docs/apps-api/shopify-webhooks-guide/` | `sec-1` |
| apps-api | `/guides/shopify-handbook/advanced/storefront-mcp-overview/` | `/guides/shopify-handbook/docs/apps-api/storefront-mcp-overview/` | `sec-1` |
| build-service | `/guides/shopify-handbook/advanced/independent-site-pricing-expectations/` | `/guides/shopify-handbook/docs/build-service/independent-site-pricing-expectations/` | `sec-1` |
| build-service | `/guides/shopify-handbook/advanced/shopify-diy-vs-done-for-you/` | `/guides/shopify-handbook/docs/build-service/shopify-diy-vs-done-for-you/` | `sec-1` |
| build-service | `/guides/shopify-handbook/advanced/shopify-fiverr-upwork-vs-agency/` | `/guides/shopify-handbook/docs/build-service/shopify-fiverr-upwork-vs-agency/` | `sec-1` |
| build-service | `/guides/shopify-handbook/advanced/shopify-pricing-package-comparison/` | `/guides/shopify-handbook/docs/build-service/shopify-pricing-package-comparison/` | `sec-1` |
| build-service | `/guides/shopify-handbook/advanced/shopify-store-build-service/` | `/guides/shopify-handbook/docs/build-service/shopify-store-build-service/` | `sec-1` |
| build-service | `/guides/shopify-handbook/advanced/store-detection/` | `/guides/shopify-handbook/docs/build-service/store-detection/` | `sec-1` |
| build-service | `/guides/shopify-handbook/advanced/store-diagnosis-consulting/` | `/guides/shopify-handbook/docs/build-service/store-diagnosis-consulting/` | `sec-1` |
| conversion | `/guides/shopify-handbook/advanced/bfcm-guide/` | `/guides/shopify-handbook/docs/conversion/bfcm-guide/` | `sec-1` |
| conversion | `/guides/shopify-handbook/advanced/conversion-optimization/` | `/guides/shopify-handbook/docs/conversion/conversion-optimization/` | `sec-1` |
| conversion | `/guides/shopify-handbook/advanced/shopify-rollouts-ab-testing/` | `/guides/shopify-handbook/docs/conversion/shopify-rollouts-ab-testing/` | `sec-1` |
| conversion | `/guides/shopify-handbook/basic/shopify-buy-x-get-y-discount/` | `/guides/shopify-handbook/docs/conversion/shopify-buy-x-get-y-discount/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/advanced/cross-border-advanced/` | `/guides/shopify-handbook/docs/cross-border/cross-border-advanced/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/advanced/eu-compliance-gpsr-epr-ppwr/` | `/guides/shopify-handbook/docs/cross-border/eu-compliance-gpsr-epr-ppwr/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/advanced/gdpr-compliance-guide/` | `/guides/shopify-handbook/docs/cross-border/gdpr-compliance-guide/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/advanced/global-logistics/` | `/guides/shopify-handbook/docs/cross-border/global-logistics/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/advanced/multi-market-strategy/` | `/guides/shopify-handbook/docs/cross-border/multi-market-strategy/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/advanced/shopify-geo-redirect/` | `/guides/shopify-handbook/docs/cross-border/shopify-geo-redirect/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/advanced/shopify-managed-markets-duties/` | `/guides/shopify-handbook/docs/cross-border/shopify-managed-markets-duties/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/advanced/shopify-markets-localization/` | `/guides/shopify-handbook/docs/cross-border/shopify-markets-localization/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/advanced/shopify-spring-2026-editions/` | `/guides/shopify-handbook/docs/cross-border/shopify-spring-2026-editions/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/advanced/us-sales-tax-guide/` | `/guides/shopify-handbook/docs/cross-border/us-sales-tax-guide/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/advanced/us-tariff-de-minimis-guide/` | `/guides/shopify-handbook/docs/cross-border/us-tariff-de-minimis-guide/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/basic/multi-market-tax/` | `/guides/shopify-handbook/docs/cross-border/multi-market-tax/` | `sec-1` |
| cross-border | `/guides/shopify-handbook/basic/shipping-tax/` | `/guides/shopify-handbook/docs/cross-border/shipping-tax/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/beginner-pitfalls/` | `/guides/shopify-handbook/docs/getting-started/beginner-pitfalls/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/collaborator/` | `/guides/shopify-handbook/docs/getting-started/collaborator/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/getting-started/` | `/guides/shopify-handbook/docs/getting-started/getting-started/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/payment-setup/` | `/guides/shopify-handbook/docs/getting-started/payment-setup/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/release-product/` | `/guides/shopify-handbook/docs/getting-started/release-product/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/remove-password/` | `/guides/shopify-handbook/docs/getting-started/remove-password/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/shopify-admin-2026-redesign/` | `/guides/shopify-handbook/docs/getting-started/shopify-admin-2026-redesign/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/shopify-billing/` | `/guides/shopify-handbook/docs/getting-started/shopify-billing/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/shopify-registration/` | `/guides/shopify-handbook/docs/getting-started/register-your-store/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/shopify-vs-wordpress/` | `/guides/shopify-handbook/docs/getting-started/shopify-vs-wordpress/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/store-security-setup/` | `/guides/shopify-handbook/docs/getting-started/store-security-setup/` | `sec-1` |
| getting-started | `/guides/shopify-handbook/basic/zoho/` | `/guides/shopify-handbook/docs/getting-started/zoho/` | `sec-1` |
| marketing | `/guides/shopify-handbook/advanced/bfcm-2026-playbook/` | `/guides/shopify-handbook/docs/marketing/bfcm-2026-playbook/` | `sec-1` |
| marketing | `/guides/shopify-handbook/advanced/content-marketing/` | `/guides/shopify-handbook/docs/marketing/content-marketing/` | `sec-1` |
| marketing | `/guides/shopify-handbook/advanced/loyalty-program/` | `/guides/shopify-handbook/docs/marketing/loyalty-program/` | `sec-1` |
| marketing | `/guides/shopify-handbook/advanced/marketing-automation/` | `/guides/shopify-handbook/docs/marketing/marketing-automation/` | `sec-1` |
| marketing | `/guides/shopify-handbook/advanced/shopify-analytics-tracking/` | `/guides/shopify-handbook/docs/marketing/shopify-analytics-tracking/` | `sec-1` |
| marketing | `/guides/shopify-handbook/advanced/shopify-marketing/` | `/guides/shopify-handbook/docs/marketing/shopify-marketing/` | `sec-1` |
| marketing | `/guides/shopify-handbook/advanced/shopify-subscription-commerce-guide/` | `/guides/shopify-handbook/docs/marketing/shopify-subscription-commerce-guide/` | `sec-1` |
| marketing | `/guides/shopify-handbook/advanced/shopify-whatsapp-marketing/` | `/guides/shopify-handbook/docs/marketing/shopify-whatsapp-marketing/` | `sec-1` |
| marketing | `/guides/shopify-handbook/advanced/social-media-marketing/` | `/guides/shopify-handbook/docs/marketing/social-media-marketing/` | `sec-1` |
| marketing | `/guides/shopify-handbook/advanced/tiktok-shop-integration/` | `/guides/shopify-handbook/docs/marketing/tiktok-shop-integration/` | `sec-1` |
| marketing | `/guides/shopify-handbook/basic/customer-segmentation/` | `/guides/shopify-handbook/docs/marketing/customer-segmentation/` | `sec-1` |
| marketing | `/guides/shopify-handbook/basic/marketing-strategies/` | `/guides/shopify-handbook/docs/marketing/marketing-strategies/` | `sec-1` |
| operations | `/guides/shopify-handbook/advanced/customer-service-optimization/` | `/guides/shopify-handbook/docs/operations/customer-service-optimization/` | `sec-1` |
| operations | `/guides/shopify-handbook/advanced/independent-site-ongoing-operations/` | `/guides/shopify-handbook/docs/operations/independent-site-ongoing-operations/` | `sec-1` |
| operations | `/guides/shopify-handbook/advanced/multi-channel-integration/` | `/guides/shopify-handbook/docs/operations/multi-channel-integration/` | `sec-1` |
| operations | `/guides/shopify-handbook/advanced/operation-optimization/` | `/guides/shopify-handbook/docs/operations/operation-optimization/` | `sec-1` |
| operations | `/guides/shopify-handbook/advanced/shopify-app-checkout-hijack-2026/` | `/guides/shopify-handbook/docs/operations/shopify-app-checkout-hijack-2026/` | `sec-1` |
| operations | `/guides/shopify-handbook/advanced/shopify-plus-enterprise/` | `/guides/shopify-handbook/docs/operations/shopify-plus-enterprise/` | `sec-1` |
| operations | `/guides/shopify-handbook/advanced/shopify-plus/` | `/guides/shopify-handbook/docs/operations/shopify-plus/` | `sec-1` |
| operations | `/guides/shopify-handbook/tools/store-search/` | `/guides/shopify-handbook/docs/operations/store-search/` | `store-search` |
| operations | `/guides/shopify-handbook/tools/whatshop/` | `/guides/shopify-handbook/docs/operations/whatshop/` | `sec-1` |
| payments | `/guides/shopify-handbook/advanced/cross-border-tax-guide/` | `/guides/shopify-handbook/docs/payments/cross-border-tax-guide/` | `sec-1` |
| payments | `/guides/shopify-handbook/advanced/currency-tax-management/` | `/guides/shopify-handbook/docs/payments/currency-tax-management/` | `sec-1` |
| payments | `/guides/shopify-handbook/advanced/paypal-business-account/` | `/guides/shopify-handbook/docs/payments/paypal-business-account/` | `sec-1` |
| payments | `/guides/shopify-handbook/advanced/shopify-payments-china/` | `/guides/shopify-handbook/docs/payments/shopify-payments-china/` | `sec-1` |
| payments | `/guides/shopify-handbook/basic/checkout-optimization/` | `/guides/shopify-handbook/docs/payments/checkout-optimization/` | `sec-1` |
| payments | `/guides/shopify-handbook/basic/order-status/` | `/guides/shopify-handbook/docs/payments/order-status/` | `sec-1` |
| payments | `/guides/shopify-handbook/basic/shopify-multi-currency-setup/` | `/guides/shopify-handbook/docs/payments/shopify-multi-currency-setup/` | `sec-1` |
| performance | `/guides/shopify-handbook/advanced/web-performance-dashboard/` | `/guides/shopify-handbook/docs/performance/web-performance-dashboard/` | `sec-1` |
| performance | `/guides/shopify-handbook/basic/app-recommendations/` | `/guides/shopify-handbook/docs/performance/app-recommendations/` | `sec-1` |
| products-orders | `/guides/shopify-handbook/advanced/shopify-metafields-metaobjects/` | `/guides/shopify-handbook/docs/products-orders/shopify-metafields-metaobjects/` | `sec-1` |
| products-orders | `/guides/shopify-handbook/advanced/shopify-returns-reverse-logistics-guide/` | `/guides/shopify-handbook/docs/products-orders/shopify-returns-reverse-logistics-guide/` | `sec-1` |
| products-orders | `/guides/shopify-handbook/basic/collections-setup/` | `/guides/shopify-handbook/docs/products-orders/collections-setup/` | `sec-1` |
| products-orders | `/guides/shopify-handbook/basic/international-shipping/` | `/guides/shopify-handbook/docs/products-orders/international-shipping/` | `sec-1` |
| products-orders | `/guides/shopify-handbook/basic/product-image-optimization/` | `/guides/shopify-handbook/docs/products-orders/product-image-optimization/` | `sec-1` |
| products-orders | `/guides/shopify-handbook/basic/product-variants-guide/` | `/guides/shopify-handbook/docs/products-orders/product-variants-guide/` | `sec-1` |
| products-orders | `/guides/shopify-handbook/basic/shopify-discount-codes-guide/` | `/guides/shopify-handbook/docs/products-orders/shopify-discount-codes-guide/` | `sec-1` |
| seo | `/guides/shopify-handbook/advanced/advanced-seo-strategies/` | `/guides/shopify-handbook/docs/seo/advanced-seo-strategies/` | `sec-1` |
| seo | `/guides/shopify-handbook/advanced/ai-traffic-attribution/` | `/guides/shopify-handbook/docs/seo/ai-traffic-attribution/` | `sec-1` |
| seo | `/guides/shopify-handbook/advanced/competitor-alternative-page-seo/` | `/guides/shopify-handbook/docs/seo/competitor-alternative-page-seo/` | `sec-1` |
| seo | `/guides/shopify-handbook/advanced/geo-optimization/` | `/guides/shopify-handbook/docs/seo/geo-optimization/` | `sec-1` |
| seo | `/guides/shopify-handbook/advanced/google-ai-shopping-optimization/` | `/guides/shopify-handbook/docs/seo/google-ai-shopping-optimization/` | `sec-1` |
| seo | `/guides/shopify-handbook/advanced/hreflang-seo-guide/` | `/guides/shopify-handbook/docs/seo/hreflang-seo-guide/` | `sec-1` |
| seo | `/guides/shopify-handbook/advanced/seo-technical-services/` | `/guides/shopify-handbook/docs/seo/seo-technical-services/` | `sec-1` |
| seo | `/guides/shopify-handbook/advanced/shopify-agentic-storefronts/` | `/guides/shopify-handbook/docs/seo/shopify-agentic-storefronts/` | `sec-1` |
| seo | `/guides/shopify-handbook/advanced/shopify-seo/` | `/guides/shopify-handbook/docs/seo/shopify-seo/` | `sec-1` |
| seo | `/guides/shopify-handbook/basic/shopify-404-redirect/` | `/guides/shopify-handbook/docs/seo/shopify-404-redirect/` | `sec-1` |
| seo | `/guides/shopify-handbook/basic/shopify-multi-language-setup/` | `/guides/shopify-handbook/docs/seo/shopify-multi-language-setup/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/advanced/advanced-liquid-techniques/` | `/guides/shopify-handbook/docs/theme-dev/advanced-liquid-techniques/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/advanced/shopify-honeypot-antispam/` | `/guides/shopify-handbook/docs/theme-dev/shopify-honeypot-antispam/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/advanced/shopify-local-theme-development/` | `/guides/shopify-handbook/docs/theme-dev/shopify-local-theme-development/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/advanced/shopify-scripttag-deprecation/` | `/guides/shopify-handbook/docs/theme-dev/shopify-scripttag-deprecation/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/advanced/shopify-theme-bg-music/` | `/guides/shopify-handbook/docs/theme-dev/shopify-theme-bg-music/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/advanced/shopify-theme-development-guide/` | `/guides/shopify-handbook/docs/theme-dev/shopify-theme-development-guide/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/advanced/wave-animation/` | `/guides/shopify-handbook/docs/theme-dev/wave-animation/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/basic/shopify-blocks/` | `/guides/shopify-handbook/docs/theme-dev/shopify-blocks/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/basic/shopify-folders/` | `/guides/shopify-handbook/docs/theme-dev/shopify-folders/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/advanced-liquid/` | `/guides/shopify-handbook/docs/theme-dev/advanced-liquid/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/ai-theme-engineering/` | `/guides/shopify-handbook/docs/theme-dev/ai-theme-engineering/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/ajax-liquid/` | `/guides/shopify-handbook/docs/theme-dev/ajax-liquid/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/best-practices/` | `/guides/shopify-handbook/docs/theme-dev/best-practices/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/cart-objects/` | `/guides/shopify-handbook/docs/theme-dev/cart-objects/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/code-organization/` | `/guides/shopify-handbook/docs/theme-dev/code-organization/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/common-patterns/` | `/guides/shopify-handbook/docs/theme-dev/common-patterns/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/custom-sections/` | `/guides/shopify-handbook/docs/theme-dev/custom-sections/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/custom-snippets/` | `/guides/shopify-handbook/docs/theme-dev/custom-snippets/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/customer-objects/` | `/guides/shopify-handbook/docs/theme-dev/customer-objects/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/customization-examples/` | `/guides/shopify-handbook/docs/theme-dev/customization-examples/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/data-types/` | `/guides/shopify-handbook/docs/theme-dev/data-types/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/ecommerce-features/` | `/guides/shopify-handbook/docs/theme-dev/ecommerce-features/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/environment-setup/` | `/guides/shopify-handbook/docs/theme-dev/environment-setup/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/examples/` | `/guides/shopify-handbook/docs/theme-dev/examples/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/filters/` | `/guides/shopify-handbook/docs/theme-dev/filters/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/getting-started/` | `/guides/shopify-handbook/docs/theme-dev/getting-started/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/global-objects/` | `/guides/shopify-handbook/docs/theme-dev/global-objects/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/layout-templates/` | `/guides/shopify-handbook/docs/theme-dev/layout-templates/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/localization/` | `/guides/shopify-handbook/docs/theme-dev/localization/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/objects/` | `/guides/shopify-handbook/docs/theme-dev/objects/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/operators/` | `/guides/shopify-handbook/docs/theme-dev/operators/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/performance-optimization/` | `/guides/shopify-handbook/docs/theme-dev/performance-optimization/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/product-objects/` | `/guides/shopify-handbook/docs/theme-dev/product-objects/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/project-summary/` | `/guides/shopify-handbook/docs/theme-dev/project-summary/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/resources/` | `/guides/shopify-handbook/docs/theme-dev/resources/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/responsive-design/` | `/guides/shopify-handbook/docs/theme-dev/responsive-design/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/security/` | `/guides/shopify-handbook/docs/theme-dev/security/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/shopify-cli/` | `/guides/shopify-handbook/docs/theme-dev/shopify-cli/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/shopify-objects/` | `/guides/shopify-handbook/docs/theme-dev/shopify-objects/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/syntax/` | `/guides/shopify-handbook/docs/theme-dev/syntax/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/tags/` | `/guides/shopify-handbook/docs/theme-dev/tags/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/testing-deployment/` | `/guides/shopify-handbook/docs/theme-dev/testing-deployment/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/theme-development-practices/` | `/guides/shopify-handbook/docs/theme-dev/theme-development-practices/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/theme-development-workflow/` | `/guides/shopify-handbook/docs/theme-dev/theme-development-workflow/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/theme-engineering-setup/` | `/guides/shopify-handbook/docs/theme-dev/theme-engineering-setup/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/theme-settings/` | `/guides/shopify-handbook/docs/theme-dev/theme-settings/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/third-party-integrations/` | `/guides/shopify-handbook/docs/theme-dev/third-party-integrations/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/tools/` | `/guides/shopify-handbook/docs/theme-dev/tools/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/troubleshooting/` | `/guides/shopify-handbook/docs/theme-dev/troubleshooting/` | `sec-1` |
| theme-dev | `/guides/shopify-handbook/liquid/variables/` | `/guides/shopify-handbook/docs/theme-dev/variables/` | `sec-1` |
| themes | `/guides/shopify-handbook/advanced/add-section/` | `/guides/shopify-handbook/docs/themes/add-section/` | `sec-1` |
| themes | `/guides/shopify-handbook/advanced/shopify-canvas-guide/` | `/guides/shopify-handbook/docs/themes/shopify-canvas-guide/` | `sec-1` |
| themes | `/guides/shopify-handbook/advanced/shopify-horizon-theme-guide/` | `/guides/shopify-handbook/docs/themes/shopify-horizon-theme-guide/` | `sec-1` |
| themes | `/guides/shopify-handbook/basic/kk-resources-recommendation/` | `/guides/shopify-handbook/docs/themes/kk-resources-recommendation/` | `sec-1` |
| themes | `/guides/shopify-handbook/basic/menu/` | `/guides/shopify-handbook/docs/themes/menu/` | `sec-1` |
| themes | `/guides/shopify-handbook/basic/theme-setup/` | `/guides/shopify-handbook/docs/themes/theme-setup/` | `sec-1` |
| updates | `/guides/shopify-handbook/advanced/shopify-spring-2026-growth/` | `/guides/shopify-handbook/docs/updates/shopify-spring-2026-growth/` | `sec-1` |
| updates | `/guides/shopify-handbook/advanced/shopify-updates-2026-09-10/` | `/guides/shopify-handbook/docs/updates/shopify-updates-2026-09-10/` | `sec-1` |
| site | `/guides/shopify-handbook/about/` | `/guides/shopify-handbook/docs/site/about/` | `sec-1` |
| site | `/guides/shopify-handbook/cases/` | `/guides/shopify-handbook/docs/site/cases/` | `sec-1` |
| site | `/guides/shopify-handbook/contact/` | `/guides/shopify-handbook/docs/site/contact/` | `sec-1` |
| site | `/guides/shopify-handbook/pricing/` | `/guides/shopify-handbook/docs/site/pricing/` | `sec-1` |
| site | `/guides/shopify-handbook/privacy-policy/` | `/guides/shopify-handbook/docs/site/privacy-policy/` | `sec-1` |
| site | `/guides/shopify-handbook/shopify-independent-site/` | `/guides/shopify-handbook/docs/site/shopify-independent-site/` | `sec-1` |
| site | `/guides/shopify-handbook/terms/` | `/guides/shopify-handbook/docs/site/terms/` | `sec-1` |

## Redirect rule

Deploy serves a committed static snapshot. Each old path keeps `index.html`. That stub page sends the browser to the new URL. Local verify uses the same files.

The local static server returns HTTP 200 for a stub page. It does not issue a 3xx status. A live check opens the stub, then opens the target URL that the stub names.

## Verify feature map

`.agents/skills/verify/features/README.md` now lists the Shopify handbook. Other guides under `site/guides/**` stay out of that map. Drive handbook routes with `node scripts/verify-site.mjs`.
