# Ablation protocol

## Conditions (clean instruction surfaces)

Snapshots under `docs/audit/conditions/{A,B,C}/` differ only in maintainer prose.
Code and site data stay shared; the runner injects the condition text through the
agent system prompt so the only controlled variable is instruction surface.

## Tasks

1. `task-guide-hygiene.md` — fix fixture HTML (no `sync()` after `X.init`, host escape).
2. `task-workbench.md` — place `audit-probe-handbook` via `siteRefs` or `unmapped`.

## Runner

```bash
AUDIT_AGENT=claude AUDIT_TASKS=guide,workbench AUDIT_REPS=3 \
  node docs/audit/run-ablation.mjs
```

Scores: `node docs/audit/score-task.mjs guide|workbench`.

## Pre-registered pruning

See `preregistered-rules.md`. Applied results in `scorecard.md`.
