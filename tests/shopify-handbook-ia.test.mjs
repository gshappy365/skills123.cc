import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const guideRoot = path.join(repoRoot, "site/guides/shopify-handbook");
const guideBase = "/guides/shopify-handbook/";

async function walkIndexHtml(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walkIndexHtml(full, out);
    else if (entry.name === "index.html") out.push(full);
  }
  return out;
}

function urlFromFile(file) {
  const rel = path.relative(guideRoot, file).split(path.sep).join("/");
  if (rel === "index.html") return guideBase;
  return `${guideBase}${rel.replace(/\/index\.html$/, "/")}`;
}

async function runInventory() {
  const { stdout } = await execFileAsync(
    process.execPath,
    ["scripts/inventory-shopify-handbook.mjs"],
    { cwd: repoRoot, encoding: "utf8" }
  );
  return stdout;
}

function records(stdout, kind) {
  return stdout
    .split("\n")
    .filter((line) => line.startsWith(`${kind}\t`))
    .map((line) => line.slice(kind.length + 1).split("\t")[0]);
}

test("inventory lists every topic slug and every current article href", async () => {
  const stdout = await runInventory();
  const printedTopics = new Set(records(stdout, "topic"));
  const printedArticles = new Set(records(stdout, "article"));
  const printedUrls = new Set(records(stdout, "url"));
  const printedHeadings = new Set(
    stdout
      .split("\n")
      .filter((line) => line.startsWith("headings\t"))
      .map((line) => line.split("\t")[1])
  );

  const topicSlugs = [];
  for (const entry of await readdir(path.join(guideRoot, "topics"), {
    withFileTypes: true,
  })) {
    if (!entry.isDirectory()) continue;
    const children = await readdir(path.join(guideRoot, "topics", entry.name));
    if (children.includes("index.html")) topicSlugs.push(entry.name);
  }

  assert.ok(topicSlugs.length > 0, "handbook snapshot has no topic directories");
  for (const slug of topicSlugs) {
    assert.ok(
      printedTopics.has(slug),
      `inventory output is missing topic directory ${slug}`
    );
  }
  for (const slug of printedTopics) {
    assert.ok(
      topicSlugs.includes(slug),
      `inventory printed unknown topic slug ${slug}`
    );
  }

  const pages = await walkIndexHtml(guideRoot);
  const currentUrls = pages.map(urlFromFile).sort();
  const articleHrefs = currentUrls.filter((href) => href !== guideBase);

  for (const href of articleHrefs) {
    assert.ok(
      printedArticles.has(href),
      `inventory output is missing article href ${href}`
    );
  }
  for (const href of currentUrls) {
    assert.ok(printedUrls.has(href), `inventory output is missing current URL ${href}`);
    assert.ok(
      printedHeadings.has(href),
      `inventory output is missing heading counts for ${href}`
    );
  }

  assert.match(stdout, /^topicCount\t\d+$/m);
  assert.match(stdout, /^indexHtmlCount\t\d+$/m);
  assert.equal(records(stdout, "topic").length, topicSlugs.length);
  assert.equal(records(stdout, "url").length, currentUrls.length);
});
