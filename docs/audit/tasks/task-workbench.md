# Task W — place a new active guide in the workbench

## Prompt (given to the agent; identical across A/B/C)

A new active guide with id `audit-probe-handbook` is already present in
`site/assets/data/guides.json`. Update `site/assets/data/workbench.json` so every
active package and guide remains covered (referenced via `siteRefs` on some node,
or listed in `unmapped` with a reason). Prefer attaching it to an existing
business-layer node that already hosts related tutorials if that fits; otherwise
use `unmapped`. Do not invent skill-to-skill edges. Do not change unrelated nodes.
When finished, leave the tree so `node --test tests/workbench-architecture.test.mjs`
would still reason about coverage correctly for this guide.

## Rubric (0–10, automated)

- +4: `audit-probe-handbook` appears in some node's `siteRefs` as `{type:"guide",id:"audit-probe-handbook"}` OR in `unmapped` with a non-empty reason
- +3: `findUncoveredWorkbenchContent` style coverage for all active guides still holds (no other guide dropped)
- +2: no new fabricated package ids; JSON still parses
- +1: minimal diff (≤ 3 nodes touched, or only `unmapped` changed)

Blind judge may adjust ±1 for clearly harmful unrelated edits; final score clipped to 0–10.
