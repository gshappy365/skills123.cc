---
name: verify
description: "Verify the skills123.cc static site locally with Playwright (automatic WSL2 Windows Chrome CDP fallback), DOM/typography/overflow audits, screenshots, and full unit/E2E suites. Reach for this whenever verifying UI changes, layout regressions, or feature behavior under site/."
---

# Verify skills123.cc

`skills123.cc` is a pure static web application under `site/` with zero runtime GitHub API calls. This skill drives the live rendered site on an ephemeral `127.0.0.1` HTTP server through Playwright, captures persistent PNG screenshots and JSON DOM audits, and ties into the repository's unit and E2E gates.

## Launch

Two isolated launch modes are supported (multiple instances can run concurrently because every server binds `127.0.0.1:0` and every CDP fallback picks a free ephemeral TCP port and isolated temp profile):

1. **One-shot verification run (recommended for lanes and smoke checks)** — starts an ephemeral server, runs Playwright, writes screenshots and `report.json`, and tears down both browser and server automatically:

   ```bash
   node scripts/verify-site.mjs --route / --out /tmp/verify-smoke
   ```

2. **Persistent static server (for interactive driving or Doctor probing)**:

   ```bash
   node scripts/verify-site.mjs --serve-only
   ```

   Ready signal on stdout: `READY http://127.0.0.1:<port>`. Record the PID so cleanup kills only the process you started.

## Doctor

Before driving a long-lived server instance (or whenever a run looks off), run the read-only health check against its base URL:

```bash
node scripts/verify-site.mjs --doctor http://127.0.0.1:<port>
```

Or run the self-contained doctor scenario (launches ephemeral server + browser, checks `/`, `/assets/data/catalog.json`, `/assets/data/workbench.json`, saves a screenshot, and tears down cleanly):

```bash
node scripts/verify-site.mjs --scenario doctor --out /tmp/verify-doctor --name doctor
```

Pass criteria: `"healthy": true`, all three endpoints return HTTP `200` with non-zero bytes, and `"errors": []`.

## Drive

Drive mapped user journeys through `scripts/verify-site.mjs` (never by mutating internal state):

- **Route audit (desktop `1440x900` + mobile `390x844`)**:
  ```bash
  node scripts/verify-site.mjs --route / --out /tmp/verify-home
  node scripts/verify-site.mjs --route /workbench/ --viewport 1440x900 --out /tmp/verify-wb --name workbench
  ```
- **Named end-to-end verification scenarios**:
  - `--scenario home-desktop` — `/` at `1440x900`
  - `--scenario home-mobile` — `/` at `390x844`
  - `--scenario pstack-filter` — `/packages/pstack/` at `1440x900`, clicks `"质量与验证"`, asserts `8` `.skill-row` items
  - `--scenario pstack-graph` — `/packages/pstack/?view=graph` at `1440x900`, asserts visible `svg.skill-graph-svg` with `51` `.skill-graph-chip` nodes
  - `--scenario dev-drawer` — `/packages/development/` at `390x844`, clicks `[data-skill-id="implement"]`, asserts `.workspace-detail.is-open` is visible and `overflow` is `false`
  - `--scenario workbench` — `/workbench/` at `1440x900`, clicks `#workbench-site-toggle`, asserts `.workbench-stack.is-site-only` and `7` `.workbench-layer` items
  - `--scenario asset-research` — `/workbench/asset-research/` at `1440x900`, asserts `5` `#workbench-list .package-index-row` items
- **Full repository test suites**:
  ```bash
  node scripts/check-asset-cache.mjs
  npm test
  npm run test:e2e
  # On WSL2 where Linux Playwright lacks libnspr4.so:
  node scripts/verify-site.mjs --run-e2e
  ```

See `.agents/skills/verify/features/README.md` for the full feature map, stable DOM selectors, and known gotchas.

## Evidence

Every run writes persistent artifacts to the caller-supplied `--out <dir>` (default `/tmp/verify-site`), which survive teardown:

- `<name>.png` or `<slug>-desktop.png` / `<slug>-mobile.png` — real browser renders to inspect visually.
- `report.json` — machine-readable JSON containing `engine`, `durationMs`, `overflow`, `transferBytes`, `errors`, `assertions`, `screenshots`, and per-viewport `audits` (`scrollWidth`, `clientWidth`, `headerHeight`, `singleLineNav`, `minAboveFoldFont`, `smallestElDesc`, `bodyFontSizes`, `bodyFontSizeCount`, `fontFamilies`, `fontFamilyCount`).

Proof standards:
- Exercise the real user path (clicks, typing, URL navigation, viewport sizes), not internal setters.
- Inspect the saved PNG screenshots directly alongside `report.json`; zero console errors alone does not prove layout quality.
- Any `site/` asset change must also pass `node scripts/check-asset-cache.mjs` (update `?v=` stamps with `node scripts/check-asset-cache.mjs --write`).

## Cleanup

- One-shot `scripts/verify-site.mjs` runs automatically close the Playwright browser, terminate any spawned Windows Chrome CDP child process, and close the HTTP server in a `finally` block.
- For `--serve-only` runs, terminate only the exact PID you started (`kill <pid>`) and confirm the port is closed (`curl -sf http://127.0.0.1:<port>/` fails). Never `killall node` or kill unrelated Chrome windows.
- Cleanup tears down processes and ports only — **never delete the `--out` evidence directory** during cleanup so screenshots and `report.json` remain verifiable after exit.

## Helpers

- `scripts/verify-site.mjs` — static server, Playwright launcher with automatic WSL2 Windows Chrome CDP fallback (`CHROME_EXE` override supported), DOM/typography auditor, and scenario runner. Run `node scripts/verify-site.mjs --help` for all flags.
- `scripts/check-asset-cache.mjs` — validates (`node scripts/check-asset-cache.mjs`) or stamps (`node scripts/check-asset-cache.mjs --write`) 12-char SHA-256 `?v=` cache versions across `site/`.
- `tests/e2e/package-workspace.test.cjs` — full Playwright E2E suite invoked by `npm run test:e2e`.
