# Pre-registered pruning rules (locked before runs)

Recorded **before** scoring any ablation replicate.

## Keep / drop rule

Score each replicate 0–10 with the task rubric (automated probes + blind judge).
For each pair of nested instruction sets (A ⊃ B ⊃ C):

> Keep the larger set only if its **median** score is at least **2.0 points**
> higher than the smaller set’s median across the same task’s replicates.
> Otherwise discard the larger set’s extra text from always-on agent context.

Planned comparisons: A vs B, B vs C, A vs C (A vs C is diagnostic only).

## Scope of “agent-facing text”

In scope (always-on / maintainer-facing):

- Root `CONTEXT.md`, `README.md`
- `docs/adr/*.md`, `docs/*-guide.md`, `docs/guide-publishing.md`
- `docs/research/*.md` (on-demand; must not be implied always-on)

Out of scope (site content / evidence, not repo agent instructions):

- Published `site/guides/**` and `site/packages/**` snapshot HTML
- `docs/*-source/**` generator archives
- `docs/evidence/**` screenshots

## Leakage checks

A run is invalid if the transcript shows the agent opened a condition file from
another letter (A/B/C) or restored deleted always-on prose from git history
without the task asking for history. Automated probes score only the worktree
diff + test results after stripping branch names, SHAs, and run notes.
