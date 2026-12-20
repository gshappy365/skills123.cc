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

test("architecture keeps five ordered layers with unique nodes and adjacent flows", async () => {
  const { workbench, model } = await loadFixtures();
  assert.deepEqual(workbench.layers.map((layer) => layer.order), [1, 2, 3, 4, 5]);
  assert.deepEqual(
    model.layers.map((layer) => [layer.order, layer.id]),
    [
      [1, "business"],
      [2, "orchestration"],
      [3, "harness"],
      [4, "composition"],
      [5, "model"],
    ]
  );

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
  // 覆盖可以由节点 siteRefs 或 unmapped 达成；未定位内容必须写明原因。
  assert.deepEqual(findUncoveredWorkbenchContent(workbench, lookup), []);

  const unmappedHtml = renderWorkbenchUnmapped(model);
  assert.equal(unmappedHtml === "", model.unmapped.length === 0);
  for (const entry of model.unmapped) {
    assert.ok(entry.reason.trim(), `unmapped ${entry.href} needs a reason`);
    assert.ok(unmappedHtml.includes(entry.label), `unmapped ${entry.href} must be rendered`);
  }
});

test("a node with a list page leads to a page that lists its site content", async () => {
  const { workbench, lookup, model } = await loadFixtures();
  const node = findWorkbenchNode(model, "asset-research");
  assert.ok(node);
  assert.equal(node.listPath, "/workbench/asset-research/");

  const html = renderWorkbenchLayers(model);
  assert.ok(html.includes('<a class="workbench-node-name" href="/workbench/asset-research/">行研分析</a>'));
  assert.ok(html.includes('href="/workbench/asset-research/">5 项站内内容 · 查看列表 →</a>'));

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
        ? { ...layer, nodes: layer.nodes.map((item) => (item.id === "ai-marketing" ? { ...item, listPage: true } : item)) }
        : layer
    ),
  };
  assert.throws(() => buildWorkbenchModel(emptyList, lookup), /node "ai-marketing" declares a list page without site content/);
  assert.throws(() => renderWorkbenchList(model, "nope"), /has no node "nope"/);

  // 普通站内节点不生成列表页，名称仍指向官网。
  const shopify = findWorkbenchNode(model, "shopify");
  assert.equal(shopify.listPath, null);
  assert.ok(html.includes('href="https://www.shopify.com/" target="_blank" rel="noopener"'));
});

test("the business layer is split by business area, IM and Personal Agent layers are gone, and multi-link nodes label every link", async () => {
  const { workbench, lookup, model } = await loadFixtures();
  const business = model.layers.find((item) => item.id === "business");
  assert.deepEqual(
    business.nodes.map((node) => node.name),
    ["电商", "AI 营销", "AIGC", "行研分析", "反编译", "CAD", "新创业方法论", "新软件工程"]
  );
  assert.equal(model.layers.find((item) => item.id === "im"), undefined);
  assert.equal(model.layers.find((item) => item.id === "personal-agent"), undefined);
  for (const id of ["slack", "wechat", "feishu", "muse", "grok-bot", "chatgpt-gpts"]) {
    assert.equal(findWorkbenchNode(model, id), null, id);
  }
  assert.deepEqual(
    findWorkbenchNode(model, "founders-playbook").siteLinks.map((link) => link.href),
    ["/guides/founders-playbook/", "/guides/ideas-into-ai-agents/"]
  );
  assert.deepEqual(
    findWorkbenchNode(model, "software-engineering").siteLinks.map((link) => link.href),
    ["/guides/ai-native-sdlc-playbook/", "/guides/aihero-handbook/", "/guides/gfi-handbook/"]
  );

  // Harness 层收录 Claude Code 与 Grok Build，不再列出 Zcode、Workbuddy 与 Ego Lite。
  const harness = model.layers.find((item) => item.id === "harness");
  assert.deepEqual(
    harness.nodes.map((node) => node.id),
    ["codex", "claude-code", "grok-build", "deepseek-harness"]
  );
  assert.equal(findWorkbenchNode(model, "ego-lite"), null);
  assert.ok(
    findWorkbenchNode(model, "asset-research").siteLinks.some((link) => link.href === "/packages/ego-lite/")
  );
  assert.equal(findWorkbenchNode(model, "first-tree"), null);
  assert.equal(findWorkbenchNode(model, "ai-native-sdlc"), null);
  assert.equal(findWorkbenchNode(model, "raft"), null);
  assert.equal(findWorkbenchNode(model, "mira").links[0].href, "https://mirasim.ai/zh");
  assert.ok(
    findWorkbenchNode(model, "teamai-cli").siteLinks.some((link) => link.href === "/guides/first-tree-handbook/")
  );
  assert.ok(
    findWorkbenchNode(model, "mattpocock-skills").siteLinks.some(
      (link) => link.href === "/guides/ai-native-sdlc-playbook/"
    )
  );
  assert.equal(
    findWorkbenchNode(model, "translation-accuracy").links[0].href,
    "https://skills123.cc/workbench/translation-accuracy/"
  );
  assert.equal(findWorkbenchNode(model, "zcode"), null);
  assert.equal(findWorkbenchNode(model, "workbuddy"), null);

  const html = renderWorkbenchLayers(model);
  // CAD 两个官网都带标签，名称本身不再链接到某一个官网。
  const cad = findWorkbenchNode(model, "cad");
  assert.equal(cad.listPath, null);
  assert.deepEqual(cad.links, [
    { label: "嘉立创FA", href: "https://xc.jlcfa.com/" },
    { label: "乐玩 DIY", href: "https://lewandiy.com/" },
  ]);
  assert.ok(html.includes('<span class="workbench-node-name">CAD</span>'));
  assert.ok(html.includes('<a href="https://xc.jlcfa.com/" target="_blank" rel="noopener">嘉立创FA</a>'));
  assert.ok(html.includes('<a href="https://lewandiy.com/" target="_blank" rel="noopener">乐玩 DIY</a>'));

  // 单链接节点沿用「名称即官网」的写法。
  assert.ok(html.includes('<a class="workbench-node-name" href="https://baocut.com/" target="_blank" rel="noopener">AIGC</a>'));

  // 反编译：官网 + 两个站内教程。
  const decompile = findWorkbenchNode(model, "decompile");
  assert.deepEqual(
    decompile.links.map((link) => link.href),
    ["https://github.com/storytold/craft-anything"]
  );
  assert.deepEqual(
    decompile.siteLinks.map((link) => link.href),
    ["/guides/rea-handbook/", "/guides/craft-anything/"]
  );

  const withUnlabeled = (links) => ({
    ...workbench,
    layers: workbench.layers.map((item) =>
      item.id === "business"
        ? { ...item, nodes: item.nodes.map((node) => (node.id === "cad" ? { ...node, links } : node)) }
        : item
    ),
  });
  assert.throws(
    () => buildWorkbenchModel(withUnlabeled([{ href: "https://a.example/" }, { href: "https://b.example/" }]), lookup),
    /node "cad" has several links; every link needs a label/
  );
  assert.throws(
    () => buildWorkbenchModel(withUnlabeled([{ href: "http://a.example/" }]), lookup),
    /node "cad" has a link without an https address/
  );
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

  const skippingFlow = { ...workbench, flows: [{ from: "business", to: "model", direction: "down", label: "x" }] };
  assert.throws(() => buildWorkbenchModel(skippingFlow, lookup), /must connect adjacent layers/);

  const reversedFlow = { ...workbench, flows: [{ from: "model", to: "composition", direction: "down", label: "x" }] };
  assert.throws(() => buildWorkbenchModel(reversedFlow, lookup), /must connect adjacent layers/);

  // 移除 IM 与 Personal Agent 层后，业务层紧挨着 Harness 编排层（第 1 → 2 层），必须被接受。
  const businessToOrchestration = {
    ...workbench,
    flows: [{ from: "business", to: "orchestration", direction: "down", label: "x", source: "inferred" }],
  };
  assert.doesNotThrow(() => buildWorkbenchModel(businessToOrchestration, lookup));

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
    ["teamai-cli"]
  );
  assert.ok(searchWorkbench(model, "编排").every((node) => node.layerName === "Harness 编排层"));
  assert.deepEqual(
    searchWorkbench(model, "Shopify 独立站手册").map((node) => node.id),
    ["shopify"]
  );
  assert.deepEqual(searchWorkbench(model, "   "), []);
  assert.deepEqual(searchWorkbench(null, "codex"), []);
});

test("home page links the architecture page", async () => {
  const [home, page] = await Promise.all([
    readFile(new URL("index.html", site), "utf8"),
    readFile(new URL("workbench/index.html", site), "utf8"),
  ]);

  assert.match(home, /<a href="\/workbench\/">工作台架构<\/a>/);
  assert.match(home, /<ol class="workbench-strip" id="workbench-layers"/);
  assert.match(home, /id="workbench-results"/);
  assert.match(home, /<section class="workbench-strip-index" id="workbench-strip"/);
  assert.match(page, /<link rel="canonical" href="https:\/\/skills123\.cc\/workbench\/">/);
  assert.match(page, /<ol class="workbench-stack" id="workbench-stack"/);
  assert.match(page, /<button type="button" id="workbench-site-toggle" aria-pressed="false">/);
});
