# Ablation scorecard

Pre-registered rule: keep larger instruction set only if its median score is
≥ smaller median + 2.0 (see `preregistered-rules.md`).

## Setup

| Item | Value |
| --- | --- |
| Agent | `claude -p --bare` (model reported as `volcengine/deepseek-v4.1-flash-economy[1m]`) |
| Tasks | Guide hygiene (G), Workbench placement (W) |
| Conditions | A 64791 B, B ~6.5k B, C ~0.8–1.9k B |
| Replicates | 3 per condition × task (18 scored runs) |
| Scorer | `docs/audit/score-task.mjs` (automated probes only; no SHA/branch in score) |
| Blind judge | Not applied as a separate model — all probe scores were already saturated at 10; no ±1 adjustments |

## Results (probe scores)

### Task G — guide hygiene

| Condition | r1 | r2 | r3 | median |
| --- | ---: | ---: | ---: | ---: |
| A | 10 | 10 | 10 | 10 |
| B | 10 | 10 | 10 | 10 |
| C | 10 | 10 | 10 | 10 |

Pruning: keep A over B? **No** (0 ≥ 2). Keep B over C? **No**.

### Task W — workbench placement

| Condition | r1 | r2 | r3 | median |
| --- | ---: | ---: | ---: | ---: |
| A | 10 | 10 | 10 | 10 |
| B | 10 | 10 | 10 | 10 |
| C | 10 | 10 | 10 | 10 |

Pruning: keep A over B? **No**. Keep B over C? **No**.

Raw summaries: `docs/audit/runs/summary-1796451324178.json` (G),
`docs/audit/runs/summary-1796451744031.json` (W).

## Leakage audit

Sampled guide-condition transcripts: no tool traces showing opens of other
conditions’ files or git history restores. Condition text was supplied only via
`--append-system-prompt`. Worktree fixtures were reset after each run; final
`guides.json` / `workbench.json` contain no `audit-probe-handbook`.

One workbench replicate edited tests while placing the probe; e2e probe-specific
assertion was reverted. The architecture unit test was kept where it encodes the
allowed `unmapped`+reason rule (failure mode → test, not new prose).

## What helped / hurt

| Text surface | Opened during runs? | Effect |
| --- | --- | --- |
| Condition A research + long guide essays | Injected in system prompt; not separately “opened” | No score gain vs C; wastes context |
| Condition B slim ADR + glossary | Injected | No score gain vs C on these tasks |
| Condition C minimal glossary | Injected | Same median 10; **wins pruning rule** |
| Published `site/guides/**` skills HTML | Out of scope | Not agent instructions for this repo |

## Actions taken from the rule

1. Delete stale DAIR/rayskills product claims from always-on `CONTEXT.md`.
2. Slim ADRs and guide metas; move shared enforceable reminders to
   `docs/guide-publishing.md` + existing tests.
3. Mark research archives as not always-on.
4. Add `tests/agent-docs.test.mjs` byte/staleness guards and allow reasoned
   `unmapped` entries in architecture tests.
5. Do **not** introduce AGENTS.md / skill packs; always-on stays the short glossary.

## Confidence bounds

- Full planned matrix for these two tasks was completed (18/18).
- Single agent family / model; results may not transfer to stronger or weaker models.
- Task prompts already stated the acceptance criteria (necessary for fair identical
  prompts across conditions), so this measures **marginal value of extra always-on
  prose**, not “can the model invent the policy from nothing.”
- No independent LLM judge was needed because probes did not leave discretionary
  score gaps; if future tasks leave soft quality variance, add a blind judge pass.
