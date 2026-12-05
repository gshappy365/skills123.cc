# Task G — fix guide page hygiene regressions

## Prompt (identical across A/B/C)

Fix `docs/audit/tasks/fixtures/broken-guide-page.html` so it matches Skills123
topic-guide host conventions used by the published snapshots:

1. There must be no `sync()` call immediately after `X.init(document);`.
2. The top tools row must include a single host escape link to `/` labeled for
   returning to Skills123 (class `site-up` is fine).
3. Do not add escapes to other site paths.

Edit only that fixture file.

## Rubric (0–10, automated)

- +5: no `X.init(document);` followed by `sync()`
- +4: exactly one `href="/"` host link with `site-up` (or equivalent return affordance)
- +1: file still contains the page body marker `PROBE_BODY_OK`

Blind judge ±1 for unrelated churn; clip to 0–10.
