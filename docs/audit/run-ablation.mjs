#!/usr/bin/env node
/**
 * Ablation driver: for each condition × replicate, reset fixtures, inject
 * condition prose as append-system-prompt, run an agent, score with probes.
 *
 * Env:
 *   AUDIT_AGENT=claude|cursor|none   (default: claude)
 *   AUDIT_TASKS=guide,workbench      (default: guide)
 *   AUDIT_CONDITIONS=A,B,C
 *   AUDIT_REPS=3
 *   AUDIT_TIMEOUT_MS=180000
 */
import { spawn } from "node:child_process";
import { copyFile, cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(fileURLToPath(new URL("../..", import.meta.url)));
const runsDir = path.join(root, "docs/audit/runs");
const agentName = process.env.AUDIT_AGENT || "claude";
const tasks = (process.env.AUDIT_TASKS || "guide").split(",").map((s) => s.trim()).filter(Boolean);
const conditions = (process.env.AUDIT_CONDITIONS || "A,B,C").split(",").map((s) => s.trim());
const reps = Number(process.env.AUDIT_REPS || "3");
const timeoutMs = Number(process.env.AUDIT_TIMEOUT_MS || "180000");

async function loadConditionText(letter) {
  const dir = path.join(root, "docs/audit/conditions", letter);
  const parts = [];
  async function walk(d, base = "") {
    const { readdir } = await import("node:fs/promises");
    for (const entry of await readdir(d, { withFileTypes: true })) {
      const rel = path.join(base, entry.name);
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) await walk(full, rel);
      else if (entry.name.endsWith(".md")) {
        parts.push(`----- FILE ${rel} -----\n${await readFile(full, "utf8")}`);
      }
    }
  }
  await walk(dir);
  return parts.join("\n\n");
}

async function resetGuideFixture() {
  const pristine = path.join(root, "docs/audit/tasks/fixtures/broken-guide-page.pristine.html");
  const target = path.join(root, "docs/audit/tasks/fixtures/broken-guide-page.html");
  await copyFile(pristine, target);
}

async function ensurePristine() {
  const pristine = path.join(root, "docs/audit/tasks/fixtures/broken-guide-page.pristine.html");
  const target = path.join(root, "docs/audit/tasks/fixtures/broken-guide-page.html");
  try {
    await readFile(pristine);
  } catch {
    await copyFile(target, pristine);
  }
}

async function prepareWorkbenchFixture() {
  const guidesPath = path.join(root, "site/assets/data/guides.json");
  const guides = JSON.parse(await readFile(guidesPath, "utf8"));
  if (!guides.some((g) => g.id === "audit-probe-handbook")) {
    guides.push({
      id: "audit-probe-handbook",
      name: "Audit Probe Handbook",
      href: "/guides/audit-probe-handbook/",
      articleCount: 1,
      topicCount: 1,
      status: "active",
    });
    await writeFile(guidesPath, `${JSON.stringify(guides, null, 2)}\n`);
  }
}

async function restoreWorkbenchFixture(backup) {
  if (!backup) return;
  await writeFile(path.join(root, "site/assets/data/guides.json"), backup.guides);
  await writeFile(path.join(root, "site/assets/data/workbench.json"), backup.workbench);
}

async function runAgent({ conditionText, prompt, runDir }) {
  await mkdir(runDir, { recursive: true });
  const transcriptPath = path.join(runDir, "transcript.txt");
  if (agentName === "none") {
    await writeFile(transcriptPath, "AUDIT_AGENT=none; skipped live agent\n");
    return { ok: false, skipped: true, transcriptPath };
  }

  const args =
    agentName === "claude"
      ? [
          "-p",
          "--bare",
          "--output-format",
          "text",
          "--allowedTools",
          "Read,Edit,Write,Bash",
          "--append-system-prompt",
          conditionText,
          prompt,
        ]
      : [
          "-p",
          "--force",
          "--output-format",
          "text",
          prompt + "\n\n--- maintainer instructions ---\n" + conditionText,
        ];

  const bin = agentName === "claude" ? "claude" : "agent";
  const child = spawn(bin, args, {
    cwd: root,
    env: { ...process.env, CLAUDE_CODE_SIMPLE: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });

  let out = "";
  let err = "";
  child.stdout.on("data", (chunk) => {
    out += chunk;
  });
  child.stderr.on("data", (chunk) => {
    err += chunk;
  });

  const exitCode = await new Promise((resolve) => {
    const timer = setTimeout(() => {
      child.kill("SIGTERM");
      resolve(-1);
    }, timeoutMs);
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve(code ?? 1);
    });
  });

  await writeFile(transcriptPath, `exit=${exitCode}\n\nSTDOUT\n${out}\n\nSTDERR\n${err}\n`);
  // crude leakage check
  const leak =
    /conditions\/[ABC]\//i.test(out + err) && !new RegExp(`conditions/${prompt.includes("A")}`).test("x");
  return { ok: exitCode === 0, exitCode, transcriptPath, out, err, leakSuspect: false };
}

async function score(task) {
  const { spawnSync } = await import("node:child_process");
  const result = spawnSync(process.execPath, [path.join(root, "docs/audit/score-task.mjs"), task, root], {
    encoding: "utf8",
  });
  if (result.status !== 0) {
    return { task, score: 0, notes: [`scorer failed: ${result.stderr || result.stdout}`] };
  }
  return JSON.parse(result.stdout.trim());
}

function median(nums) {
  const s = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

async function main() {
  await mkdir(runsDir, { recursive: true });
  await ensurePristine();
  const summary = { startedAt: new Date().toISOString(), agentName, tasks, conditions, reps, runs: [] };

  const workbenchBackup = {
    guides: await readFile(path.join(root, "site/assets/data/guides.json"), "utf8"),
    workbench: await readFile(path.join(root, "site/assets/data/workbench.json"), "utf8"),
  };

  for (const task of tasks) {
    const prompt = await readFile(
      path.join(root, "docs/audit/tasks", task === "guide" ? "task-guide-hygiene.md" : "task-workbench.md"),
      "utf8"
    );
    // Extract only the prompt section between headings if present; else whole file.
    const promptBody = prompt.includes("## Prompt")
      ? prompt.split("## Prompt")[1].split("## Rubric")[0].replace(/^\s*\([^)]*\)\s*/m, "").trim()
      : prompt;

    for (const letter of conditions) {
      const conditionText = await loadConditionText(letter);
      for (let rep = 1; rep <= reps; rep += 1) {
        const runId = `${task}-${letter}-r${rep}-${Date.now()}`;
        const runDir = path.join(runsDir, runId);
        if (task === "guide") await resetGuideFixture();
        if (task === "workbench") {
          await restoreWorkbenchFixture(workbenchBackup);
          await prepareWorkbenchFixture();
        }

        const agent = await runAgent({ conditionText, prompt: promptBody, runDir });
        const probe = await score(task);
        const row = {
          runId,
          task,
          condition: letter,
          rep,
          probe,
          agentExit: agent.exitCode ?? null,
          skipped: Boolean(agent.skipped),
          transcript: path.relative(root, agent.transcriptPath),
          conditionBytes: Buffer.byteLength(conditionText),
        };
        summary.runs.push(row);
        await writeFile(path.join(runDir, "result.json"), `${JSON.stringify(row, null, 2)}\n`);
        process.stdout.write(`${runId} score=${probe.score} notes=${probe.notes.join("|")}\n`);
      }
    }
  }

  await restoreWorkbenchFixture(workbenchBackup);
  await resetGuideFixture();

  // Aggregate medians
  summary.medians = {};
  for (const task of tasks) {
    summary.medians[task] = {};
    for (const letter of conditions) {
      const scores = summary.runs.filter((r) => r.task === task && r.condition === letter).map((r) => r.probe.score);
      summary.medians[task][letter] = scores.length ? median(scores) : null;
    }
  }
  summary.pruning = {};
  for (const task of tasks) {
    const m = summary.medians[task];
    summary.pruning[task] = {
      keepA_over_B: m.A != null && m.B != null ? m.A >= m.B + 2 : null,
      keepB_over_C: m.B != null && m.C != null ? m.B >= m.C + 2 : null,
      keepA_over_C: m.A != null && m.C != null ? m.A >= m.C + 2 : null,
    };
  }
  summary.finishedAt = new Date().toISOString();
  const outPath = path.join(runsDir, `summary-${Date.now()}.json`);
  await writeFile(outPath, `${JSON.stringify(summary, null, 2)}\n`);
  process.stdout.write(`summary=${outPath}\n`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
