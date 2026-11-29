import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  buildWorkbenchModel,
  createWorkbenchLookup,
  findUncoveredWorkbenchContent,
  findWorkbenchNode,
  renderWorkbenchLayers,
  renderWorkbenchList,
  renderWorkbenchStrip,
  renderWorkbenchUnmapped,
  searchWorkbench,
} from "../site/assets/js/workbench-architecture.js";

const site = new URL("../site/", import.meta.url);
const readJson = (path) => readFile(new URL(path, site), "utf8").then(JSON.parse);

async function loadFixtures() {
  const [workbench, catalog, guides] = await Promise.all([
    readJson("assets/data/workbench.json"),
    readJson("assets/data/catalog.json"),
    readJson("assets/data/guides.json"),
  ]);
  const lookup = createWorkbenchLookup({ catalog, guides });
  return { workbench, catalog, guides, lookup, model: buildWorkbenchModel(workbench, lookup) };
}

test("architecture keeps six ordered layers with unique nodes and adjacent flows", async () => {
  const { workbench } = await loadFixtures();
  assert.deepEqual(workbench.layers.map((layer) => layer.order), [1, 2, 3, 4, 5, 6]);

  const layerIds = workbench.layers.map((layer) => layer.id);
  assert.equal(new Set(layerIds).size, layerIds.length);
  const nodeIds = workbench.layers.flatMap((layer) => layer.nodes.map((node) => node.id));
  assert.equal(new Set(nodeIds).size, nodeIds.length, "node ids are page anchors and must be unique");

  for (let index = 1; index < layerIds.length; index += 1) {
    const pair = [layerIds[index - 1], layerIds[index]];
    const flows = workbench.flows.filter((flow) => [flow.from, flow.to].every((id, i) => id === pair[i]));
    assert.ok(flows.length > 0, `layers ${pair.join("->")} need at least one flow`);
  }
  for (const flow of workbench.flows) {
    assert.ok(["down", "up", "both"].includes(flow.direction), flow.label);
    assert.ok(["image", "inferred"].includes(flow.source), flow.label);
  }
});

test("every active package and guide is placed in the architecture", async () => {
  const { workbench, lookup, model } = await loadFixtures();
  assert.deepEqual(findUncoveredWorkbenchContent(workbench, lookup), []);

  assert.deepEqual(model.unmapped, []);
  assert.equal(renderWorkbenchUnmapped(model), "");
});

test("a node with a list page leads to a page that lists its site content", async () => {
  const { workbench, lookup, model } = await loadFixtures();
  const node = findWorkbenchNode(model, "asset-research");
  assert.ok(node);
  assert.equal(node.listPath, "/workbench/asset-research/");

  const html = renderWorkbenchLayers(model);
  assert.ok(html.includes('<a class="workbench-node-name" href="/workbench/asset-research/">资产调研</a>'));
  assert.ok(html.includes('href="/workbench/asset-research/">3 项站内内容 · 查看列表 →</a>'));

  const list = renderWorkbenchList(model, "asset-research");
  assert.deepEqual(
    [...list.matchAll(/class="package-index-row" href="([^"]+)"/g)].map((match) => match[1]),
    node.siteLinks.map((link) => link.href)
  );
  assert.match(list, /11 SKILLS<br>4 TAGS/);
  assert.ok(list.includes("<h3>Serenity.skill</h3>"));

  // 每个声明了列表页的节点都有对应的静态页面，页面上的节点 id 与数据一致。
  const page = await readFile(new URL("workbench/asset-research/index.html", site), "utf8");
  assert.match(page, /id="workbench-list" data-node="asset-research"/);

  const emptyList = {
    ...workbench,
    layers: workbench.layers.map((layer) =>
      layer.id === "business"
        ? { ...layer, nodes: layer.nodes.map((item) => (item.id === "cad" ? { ...item, listPage: true } : item)) }
        : layer
    ),
  };
  assert.throws(() => buildWorkbenchModel(emptyList, lookup), /node "cad" declares a list page without site content/);
  assert.throws(() => renderWorkbenchList(model, "nope"), /has no node "nope"/);

  // 普通站内节点不生成列表页，名称仍指向官网。
  const shopify = findWorkbenchNode(model, "shopify");
  assert.equal(shopify.listPath, null);
  assert.ok(html.includes('href="https://www.shopify.com/" target="_blank" rel="noopener"'));
});

test("the model refuses dangling or archived site references and non-adjacent flows", async () => {
  const { workbench, lookup, catalog } = await loadFixtures();
  const withArchivedRef = {
    ...workbench,
    layers: workbench.layers.map((layer, index) =>
      index === 0 ? { ...layer, nodes: [{ ...layer.nodes[0], siteRefs: [{ type: "package", id: "waza" }] }] } : layer
    ),
  };
  assert.throws(() => buildWorkbenchModel(withArchivedRef, lookup), /archived site content package:waza/);

  const unknownGuide = {
    ...workbench,
    unmapped: [{ type: "guide", id: "nope" }],
  };
  assert.throws(() => buildWorkbenchModel(unknownGuide, lookup), /unknown site content guide:nope/);

  const archivedUnmapped = { ...workbench, unmapped: [{ type: "package", id: "waza" }] };
  assert.throws(
    () => buildWorkbenchModel(archivedUnmapped, lookup),
    /archived site content package:waza/
  );

  const skippingFlow = { ...workbench, flows: [{ from: "im", to: "model", direction: "down", label: "x" }] };
  assert.throws(() => buildWorkbenchModel(skippingFlow, lookup), /must connect adjacent layers/);

  const reversedFlow = { ...workbench, flows: [{ from: "business", to: "im", direction: "down", label: "x" }] };
  assert.throws(() => buildWorkbenchModel(reversedFlow, lookup), /must connect adjacent layers/);

  const duplicatedNode = {
    ...workbench,
    layers: workbench.layers.map((layer, index) =>
      index === 1 ? { ...layer, nodes: [...layer.nodes, workbench.layers[0].nodes[0]] } : layer
    ),
  };
  assert.throws(() => buildWorkbenchModel(duplicatedNode, lookup), /must be unique/);

  // 归档技能包在查找表里，但状态不是 active。
  const archived = catalog.packages.find((pkg) => pkg.status === "archived");
  assert.ok(archived);
  assert.equal(lookup.get(`package:${archived.id}`).status, "archived");
});

test("rendered layers and home strip are anchors for every layer and node, with escaped text", async () => {
  const { model } = await loadFixtures();
  const html = renderWorkbenchLayers(model);
  const items = html.match(/<li class="workbench-(layer|connector)[ "]/g).length;
  assert.equal(items, model.layers.length + model.connectors.length);
  const nodeCount = model.layers.reduce((sum, layer) => sum + layer.nodes.length, 0);
  assert.equal(html.match(/<li class="workbench-node/g).length, nodeCount);

  for (const layer of model.layers) {
    assert.ok(html.includes(`id="${layer.id}" data-layer="${layer.id}"`));
    for (const node of layer.nodes) {
      assert.ok(html.includes(`id="${node.domId}"`));
      // 有列表页的节点用一条「查看列表」链接代替逐项链接。
      if (node.listPath) continue;
      for (const link of node.siteLinks) {
        const label = link.label.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
        assert.ok(html.includes(`<a href="${link.href}">${label}</a>`));
      }
    }
  }
  assert.equal(
    html.match(/<span class="workbench-inferred">推断<\/span>/g).length,
    model.connectors.flatMap((connector) => connector.flows).filter((flow) => flow.inferred).length
  );
  assert.doesNotMatch(html, /<script/);

  const strip = renderWorkbenchStrip(model);
  assert.equal(strip.match(/<li data-layer="/g).length, model.layers.length);
  assert.doesNotMatch(strip, /<ol/, "the home page already owns the list element");
  assert.ok(strip.includes(`href="/workbench/#composition"`));

  const hostile = buildWorkbenchModel(
    {
      ...model,
      layers: [
        {
          id: "a",
          order: 1,
          name: "<script>",
          nameEn: "x",
          role: "r",
          nodes: [{ id: "n", name: `"><img src=x onerror=1>`, detail: "&" }],
        },
        { id: "b", order: 2, name: "B", nameEn: "y", role: "r", nodes: [] },
      ],
      flows: [{ from: "a", to: "b", direction: "down", label: "<b>", source: "image" }],
      unmapped: [],
    },
    createWorkbenchLookup({ catalog: { packages: [] }, guides: [] })
  );
  const hostileHtml = renderWorkbenchLayers(hostile);
  assert.doesNotMatch(hostileHtml, /<script|<img/);
  assert.ok(!hostileHtml.includes("<b>"), "flow labels are escaped");
  assert.ok(hostileHtml.includes("&lt;script&gt;"));
});

test("global search finds architecture nodes by name, vendor, layer and linked site content", async () => {
  const { model } = await loadFixtures();

  const codex = searchWorkbench(model, " CODEX ");
  assert.equal(codex.length, 1);
  assert.equal(codex[0].href, "/workbench/#node-codex");
  assert.equal(codex[0].layerName, "Harness 层");

  assert.deepEqual(
    searchWorkbench(model, "腾讯").map((node) => node.id),
    ["teamai-cli", "workbuddy"]
  );
  assert.ok(searchWorkbench(model, "编排").every((node) => node.layerName === "Harness 编排层"));
  assert.deepEqual(
    searchWorkbench(model, "Shopify 独立站手册").map((node) => node.id),
    ["shopify"]
  );
  assert.deepEqual(searchWorkbench(model, "   "), []);
  assert.deepEqual(searchWorkbench(null, "codex"), []);
});

test("home page links the architecture and shares one cache version through its module graph", async () => {
  const versionFor = (source, modulePath) =>
    source.match(new RegExp(`${modulePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\?v=([^"'\\s)]+)`))?.[1];

  const [home, navigation, page, pageScript] = await Promise.all([
    readFile(new URL("index.html", site), "utf8"),
    readFile(new URL("assets/js/package-navigation.js", site), "utf8"),
    readFile(new URL("workbench/index.html", site), "utf8"),
    readFile(new URL("assets/js/workbench-page.js", site), "utf8"),
  ]);

  assert.match(home, /<a href="\/workbench\/">工作台架构<\/a>/);
  assert.match(home, /<ol class="workbench-strip" id="workbench-layers"/);
  assert.match(home, /id="workbench-results"/);
  assert.match(home, /<section class="workbench-strip-index" id="workbench-strip"/);

  const homeVersion = versionFor(home, "/assets/js/package-navigation.js");
  assert.ok(homeVersion);
  assert.equal(versionFor(navigation, "./workbench-architecture.js"), homeVersion);
  assert.equal(versionFor(page, "/assets/js/workbench-page.js"), homeVersion);
  assert.equal(versionFor(pageScript, "./workbench-architecture.js"), homeVersion);

  assert.match(page, /<link rel="canonical" href="https:\/\/skills123\.cc\/workbench\/">/);
  assert.match(page, /<ol class="workbench-stack" id="workbench-stack"/);
  assert.match(page, /<button type="button" id="workbench-site-toggle" aria-pressed="false">/);
});
