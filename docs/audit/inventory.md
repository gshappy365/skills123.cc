# Agent-facing document inventory

Scope: maintainer / always-on agent prose in this repository. Published
`site/guides/**` and `site/packages/**` HTML are **site content snapshots**, not
repo agent instructions, and are out of scope for deletion.

Byte sizes are pre-audit (condition A snapshot) unless noted.

| Path | Bytes (A) | Classification of statements | Action |
| --- | ---: | --- | --- |
| `CONTEXT.md` | 7245 → ~2.1k | Mix: judgmental glossary + **stale** DAIR/rayskills product facts + rules already in tests/data | Delete stale & duplicated; keep short glossary |
| `README.md` | 656 | Human product blurb (judgmental, short) | Keep |
| `docs/adr/0001-…` | 1233 | Decision why + prototype note; `[hidden]` rule partially enforceable | Slim; tests own guide search behavior |
| `docs/adr/0002-…` | 2260 | Decision why; most bullets already tested | Slim to why + test pointers |
| `docs/adr/0003-…` | 4265 | Decision why + amendments duplicating workbench tests | Slim; tests remain source of truth |
| `docs/*-guide.md` (8) | ~19k total | Rebuild recipes (operational) + license judgments + essays duplicated by tests | Slim; shared `guide-publishing.md` |
| `docs/guide-publishing.md` | (new) | Shared judgment + pointer to enforced checks | Keep short |
| `docs/research/dair-academy-plugins.md` | 23459 | Historical packaging research | Mark not always-on; keep on demand |
| `docs/research/rayskills.md` | 6477 | Historical packaging research | Mark not always-on; keep on demand |
| `docs/*-source/**` | large | Generator archives for bit-exact rebuilds | Out of scope (not instructions) |
| `docs/evidence/**` | images | Design evidence screenshots | Out of scope |
| `AGENTS.md` / `.cursor/rules` / root `SKILL.md` | 0 | **Absent** | Do not invent always-on skill packs |

## Statement classes (summary)

1. **Duplicate of data/tests** — package commits, archived IDs, seven-layer order, coverage, host escape, no `sync()`, search stamps → delete from prose; already or newly enforced in `tests/`.
2. **Mechanically enforceable** — CONTEXT must not name unknown package IDs; guide metas must stay under size budget → `tests/agent-docs.test.mjs`.
3. **Judgmental / irreducible** — domain vocabulary distinctions; XXD/AI Hero licensing posture; rebuild recipes that depend on local WorkBuddy paths and Node versions.

## Condition sizes (instruction surface for ablation)

| Condition | Files | Bytes | Contents |
| --- | ---: | ---: | --- |
| A | 15 | 64791 | Pre-audit CONTEXT + ADRs + all guide metas + research |
| B | 6 | ~6.5k | Slim CONTEXT + slim ADRs + `guide-publishing.md` |
| C | 2 | ~0.8k | README + tiny CONTEXT stub |
