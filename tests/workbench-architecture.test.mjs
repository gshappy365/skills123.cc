import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import test from "node:test";

const execFileAsync = promisify(execFile);

import {
  buildWorkbenchLayers,
  findWorkbenchNode,
  searchWorkbenchNodes,
  validateWorkbenchArchitecture,
} from "../site/assets/js/workbench-model.js";
import { searchCatalogue } from "../site/assets/js/catalogue-search.js";

const siteRoot = fileURLToPath(new URL("../site/", import.meta.url));
const architecturePath = path.join(siteRoot, "assets/data/workbench-architecture.json");

async function loadArchitecture() {
  return JSON.parse(await readFile(architecturePath, "utf8"));
}

test("workbench architecture defines the exact 6 layers and 20 diagram nodes", async () => {
  const architecture = await loadArchitecture();
  const layers = buildWorkbenchLayers(architecture);

  assert.deepEqual(
    layers.map((layer) => `${layer.number}:${layer.id}`),
    [
      "01:human-im",
      "02:business",
      "03:orchestration",
      "04:harness",
      "05:skills",
      "06:models",
    ]
  );

  assert.deepEqual(
    layers.map((layer) => layer.nodes.map((node) => node.id)),
    [
      ["slack", "wechat", "lark", "personal-agent"],
      ["shopify", "ai-marketing", "aigc"],
      ["orca", "first-tree", "dsh-superagent", "raft-build", "teamai-cli"],
      ["codex", "deepseek-harness", "zcode"],
      ["mattpocock-skills", "cursor-plugins-pstack"],
      ["claude-opus-5-5", "gpt-6-1-sol", "gemini-4-neon"],
    ]
  );
});

test("workbench boundary rejects invalid layers, kinds, self-links, and external node hrefs", async () => {
  const architecture = await loadArchitecture();

  const badLayer = structuredClone(architecture);
  badLayer.nodes[0].layerId = "nonexistent";
  assert.throws(() => validateWorkbenchArchitecture(badLayer), TypeError);

  const badKind = structuredClone(architecture);
  badKind.nodes[0].kind = "unknown";
  assert.throws(() => validateWorkbenchArchitecture(badKind), TypeError);

  const selfLink = structuredClone(architecture);
  selfLink.nodes[0].connectsTo.push(selfLink.nodes[0].id);
  assert.throws(() => validateWorkbenchArchitecture(selfLink), TypeError);

  const externalHref = structuredClone(architecture);
  externalHref.nodes[0].href = "https://example.com";
  assert.throws(() => validateWorkbenchArchitecture(externalHref), TypeError);
});

test("every architecture node resolves to a real local route and valid connections", async () => {
  const architecture = await loadArchitecture();
  for (const node of architecture.nodes) {
    const detailed = findWorkbenchNode(architecture, node.id);
    assert.ok(detailed.layer, `${node.id} should resolve its layer`);
    assert.equal(detailed.connectedNodes.length, node.connectsTo.length);

    const targetFile = path.join(siteRoot, node.href, "index.html");
    await assert.doesNotReject(
      access(targetFile),
      `missing local target page for node ${node.id}: ${node.href}`
    );

    if (node.secondaryHref) {
      await assert.doesNotReject(
        access(path.join(siteRoot, node.secondaryHref, "index.html")),
        `missing secondary page for node ${node.id}: ${node.secondaryHref}`
      );
    }
  }
  await assert.doesNotReject(
    access(path.join(siteRoot, "workbench/index.html")),
    "missing /workbench/ overview page"
  );
});

test("global search returns architecture nodes alongside packages, skills, and guides", async () => {
  const [architecture, catalog, guides] = await Promise.all([
    loadArchitecture(),
    readFile(path.join(siteRoot, "assets/data/catalog.json"), "utf8").then(JSON.parse),
    readFile(path.join(siteRoot, "assets/data/guides.json"), "utf8").then(JSON.parse),
  ]);

  const direct = searchWorkbenchNodes(architecture, "raft.build");
  assert.deepEqual(direct.map((item) => item.id), ["raft-build"]);
  assert.equal(direct[0].layerNumber, "03");

  for (const [query, expectedNodeId] of [
    ["orca", "orca"],
    ["first-tree", "first-tree"],
    ["Zcode", "zcode"],
    ["GPT 6.1-Sol", "gpt-6-1-sol"],
    ["Gemini 4 Neon", "gemini-4-neon"],
    ["Claude Opus 5.5", "claude-opus-5-5"],
    ["AIGC", "aigc"],
    ["AI 营销", "ai-marketing"],
    ["ChatGPT Dots", "personal-agent"],
  ]) {
    const result = searchCatalogue({
      catalog,
      packageSkills: {},
      guides,
      workbench: architecture,
      query,
    });
    assert.ok(
      result.workbenchMatches.some((item) => item.id === expectedNodeId),
      `query "${query}" should match architecture node "${expectedNodeId}"`
    );
  }
});

test("every generated workbench guide page has canonical URL and zero broken internal links", async () => {
  const architecture = await loadArchitecture();
  const generatedRoutes = [
    "/workbench/",
    ...architecture.nodes
      .filter((node) => node.kind === "workbench-guide")
      .map((node) => node.href),
  ];

  const broken = [];
  for (const route of generatedRoutes) {
    const file = path.join(siteRoot, route, "index.html");
    const html = await readFile(file, "utf8");
    assert.ok(
      html.includes(`<link rel="canonical" href="https://skills123.cc${route}">`),
      `${route} missing expected canonical URL`
    );
    for (const [, rawUrl] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"#?]*)/g)) {
      const target = path.join(siteRoot, decodeURIComponent(rawUrl));
      const fileToCheck = rawUrl.endsWith("/") ? path.join(target, "index.html") : target;
      try {
        await access(fileToCheck);
      } catch {
        broken.push(`${route} -> ${rawUrl}`);
      }
    }
  }
  assert.deepEqual(broken, []);
});

test("generated workbench guide pages stay in sync with generator script", async () => {
  const scriptPath = fileURLToPath(
    new URL("../scripts/build-workbench-guides.mjs", import.meta.url)
  );
  const { stdout } = await execFileAsync(process.execPath, [scriptPath, "--check"]);
  assert.match(stdout, /16 个页面/);
});
