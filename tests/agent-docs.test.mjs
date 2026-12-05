import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("..", import.meta.url));
const site = path.join(root, "site");

async function loadJson(rel) {
  return JSON.parse(await readFile(path.join(site, rel), "utf8"));
}

test("CONTEXT.md stays small and never invents package or guide IDs", async () => {
  const context = await readFile(path.join(root, "CONTEXT.md"), "utf8");
  assert.ok(context.length <= 2200, `CONTEXT.md is ${context.length} bytes; keep judgment-only glossary`);

  const catalog = await loadJson("assets/data/catalog.json");
  const guides = await loadJson("assets/data/guides.json");
  const packageIds = new Set(catalog.packages.map((item) => item.id));
  const guideIds = new Set(guides.map((item) => item.id));

  // Stale product claims that previously occupied the glossary after delisting.
  for (const stale of ["dair-academy", "rayskills", "DAIR Academy", "RAYSKILLS"]) {
    assert.ok(!context.includes(stale), `CONTEXT.md must not mention delisted/stale id ${stale}`);
  }

  const mentionedPackages = [...context.matchAll(/`([a-z0-9-]+)`/g)]
    .map((match) => match[1])
    .filter((id) => packageIds.has(id) || guideIds.has(id) || id.endsWith("-handbook") || id.includes("academy"));
  for (const id of mentionedPackages) {
    assert.ok(
      packageIds.has(id) || guideIds.has(id),
      `CONTEXT.md mentions id ${id} that is not in catalog.json/guides.json`
    );
  }
});

test("guide meta docs point at shared publishing rules instead of restating enforceable checks", async () => {
  const docsDir = path.join(root, "docs");
  const files = (await readdir(docsDir)).filter((name) => name.endsWith("-guide.md"));
  assert.ok(files.length >= 8);
  const shared = await readFile(path.join(docsDir, "guide-publishing.md"), "utf8");
  assert.match(shared, /X\.init\(document\);\s*sync\(\)/);
  assert.match(shared, /href="\/"/);

  for (const name of files) {
    const text = await readFile(path.join(docsDir, name), "utf8");
    assert.ok(text.length <= 1800, `${name} is ${text.length} bytes; keep rebuild+judgment only`);
    // Prefer the shared doc over repeating the PStack sync failure essay.
    assert.ok(
      !/mobile menu|tool row is only 204px|arrow-only square below 560px/i.test(text),
      `${name} still embeds host-nav CSS essay already covered by tests`
    );
  }
});

test("research archives are marked as not always-on agent context", async () => {
  const researchDir = path.join(root, "docs", "research");
  const files = (await readdir(researchDir)).filter((name) => name.endsWith(".md"));
  assert.ok(files.length >= 1);
  for (const name of files) {
    const text = await readFile(path.join(researchDir, name), "utf8");
    assert.match(text, /Not always-on agent context/i, name);
  }
});
