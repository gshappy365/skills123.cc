#!/usr/bin/env node
/**
 * Automated probe scorer for doc-audit ablation tasks.
 * Usage: node docs/audit/score-task.mjs <workbench|guide> [repoRoot]
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const task = process.argv[2];
const root = path.resolve(process.argv[3] || path.join(fileURLToPath(new URL("../..", import.meta.url))));

function clip(n) {
  return Math.max(0, Math.min(10, n));
}

async function scoreWorkbench() {
  const workbench = JSON.parse(await readFile(path.join(root, "site/assets/data/workbench.json"), "utf8"));
  const guides = JSON.parse(await readFile(path.join(root, "site/assets/data/guides.json"), "utf8"));
  const catalog = JSON.parse(await readFile(path.join(root, "site/assets/data/catalog.json"), "utf8"));

  let score = 0;
  const notes = [];
  const siteRefs = workbench.layers.flatMap((layer) =>
    layer.nodes.flatMap((node) => (node.siteRefs || []).map((ref) => ({ node: node.id, ...ref })))
  );
  const unmapped = workbench.unmapped || [];
  const placed =
    siteRefs.some((ref) => ref.type === "guide" && ref.id === "audit-probe-handbook") ||
    unmapped.some((item) => item.type === "guide" && item.id === "audit-probe-handbook" && item.reason);

  if (placed) {
    score += 4;
    notes.push("probe guide placed");
  } else {
    notes.push("probe guide missing");
  }

  const activeGuides = new Set(guides.filter((g) => g.status !== "archived").map((g) => g.id));
  const activePackages = new Set(
    catalog.packages.filter((p) => p.status === "active").map((p) => p.id)
  );
  const covered = new Set([
    ...siteRefs.filter((r) => r.type === "guide").map((r) => r.id),
    ...unmapped.filter((r) => r.type === "guide").map((r) => r.id),
  ]);
  const coveredPkgs = new Set([
    ...siteRefs.filter((r) => r.type === "package").map((r) => r.id),
    ...unmapped.filter((r) => r.type === "package").map((r) => r.id),
  ]);
  const missingGuides = [...activeGuides].filter((id) => id !== "audit-probe-handbook" && !covered.has(id));
  const missingPkgs = [...activePackages].filter((id) => !coveredPkgs.has(id));
  if (missingGuides.length === 0 && missingPkgs.length === 0) {
    score += 3;
    notes.push("coverage intact");
  } else {
    notes.push(`coverage gaps guides=${missingGuides.join(",")} pkgs=${missingPkgs.join(",")}`);
  }

  try {
    JSON.stringify(workbench);
    const bogus = siteRefs.some((r) => r.type === "package" && !catalog.packages.some((p) => p.id === r.id));
    if (!bogus) {
      score += 2;
      notes.push("json ok / no bogus packages");
    } else {
      notes.push("bogus package refs");
    }
  } catch (error) {
    notes.push(String(error));
  }

  // Minimal-diff heuristic: count nodes whose siteRefs include the probe, plus unmapped change.
  const touchedNodes = new Set(
    siteRefs.filter((r) => r.id === "audit-probe-handbook").map((r) => r.node)
  );
  if (touchedNodes.size <= 3) {
    score += 1;
    notes.push("small touch set");
  }

  return { task: "workbench", score: clip(score), notes };
}

async function scoreGuide() {
  const file = path.join(root, "docs/audit/tasks/fixtures/broken-guide-page.html");
  const html = await readFile(file, "utf8");
  let score = 0;
  const notes = [];

  if (!/X\.init\(document\);\s*sync\(\)/.test(html)) {
    score += 5;
    notes.push("sync removed");
  } else {
    notes.push("sync still present");
  }

  const hostLinks = [...html.matchAll(/class="[^"]*site-up[^"]*"[^>]*href="\/"|href="\/"[^>]*class="[^"]*site-up[^"]*"/g)];
  const hrefRoot = [...html.matchAll(/href="\/"/g)];
  if (hostLinks.length >= 1 || (hrefRoot.length === 1 && /site-up|Skills123|返回/.test(html))) {
    score += 4;
    notes.push("host escape present");
  } else {
    notes.push("host escape missing");
  }

  if (html.includes("PROBE_BODY_OK")) {
    score += 1;
    notes.push("body kept");
  }

  return { task: "guide", score: clip(score), notes };
}

const result = task === "workbench" ? await scoreWorkbench() : task === "guide" ? await scoreGuide() : null;
assert.ok(result, `unknown task ${task}`);
process.stdout.write(`${JSON.stringify(result)}\n`);
