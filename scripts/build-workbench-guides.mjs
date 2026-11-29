import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  buildWorkbenchLayers,
  findWorkbenchNode,
  kindBadgeLabel,
  validateWorkbenchArchitecture,
} from "../site/assets/js/workbench-model.js";

const repoRoot = fileURLToPath(new URL("../", import.meta.url));
const siteRoot = path.join(repoRoot, "site");
const architectureFile = path.join(siteRoot, "assets/data/workbench-architecture.json");
const guidesContentFile = path.join(repoRoot, "docs/workbench-guides.json");
const checkOnly = process.argv.includes("--check");

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isInternalHref(url = "") {
  return url.startsWith("/") && !url.startsWith("//");
}

function pageShell({ title, description, canonicalPath, bodyHtml, includeCopyScript = false }) {
  const copyScript = includeCopyScript
    ? `
  <script>
    (() => {
      for (const btn of document.querySelectorAll("[data-copy-code]")) {
        btn.addEventListener("click", async () => {
          const code = btn.parentElement?.querySelector("code")?.innerText ?? "";
          try {
            await navigator.clipboard.writeText(code);
            btn.textContent = "已复制";
          } catch {
            btn.textContent = "请手动复制";
          }
          setTimeout(() => { btn.textContent = "复制"; }, 1600);
        });
      }
    })();
  </script>`
    : "";

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="https://skills123.cc${escapeHtml(canonicalPath)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="article">
  <link rel="stylesheet" href="/assets/css/site.css">
  <link rel="stylesheet" href="/assets/css/workbench-guide.css">
</head>
<body>
  <div class="wb-shell">
    <header class="site-header">
      <a class="brand" href="/"><span class="mark">S</span>Skills123</a>
      <div class="wb-header-right">
        <nav class="nav" aria-label="主导航">
          <a href="/#workbench-architecture">AI 工作台架构</a>
          <a href="/#package-group-index">技能包</a>
          <a href="/guides/shopify-handbook/">专题知识库</a>
          <a href="/workbench/"><strong>学习路径</strong></a>
        </nav>
        <form class="wb-top-search" action="/" method="get" role="search">
          <input name="q" type="search" placeholder="搜索全站节点与技能" aria-label="搜索全站节点与技能" autocomplete="off">
          <button type="submit">搜索</button>
        </form>
      </div>
    </header>
${bodyHtml}
    <footer class="site-footer">Skills123 · 六层 AI 工作台架构指南 · <a href="/">返回首页</a> · <a href="/workbench/">查看全部 6 层</a></footer>
  </div>${copyScript}
</body>
</html>
`;
}

function renderOverviewPage(architecture) {
  const layers = buildWorkbenchLayers(architecture);
  const layerById = new Map(layers.map((layer) => [layer.id, layer]));
  const layerSections = layers
    .map((layer) => {
      const flowNote = layer.flowsToNext.length
        ? `<p style="margin:6px 0 0;color:var(--muted);font-size:12px;">向下层流转：${layer.flowsToNext.map((f) => escapeHtml(f.label)).join(" · ")}</p>`
        : `<p style="margin:6px 0 0;color:var(--muted);font-size:12px;">底座推理能力层，向上为 Skill 组合、Harness 与业务编排提供模型支撑。</p>`;
      const nodeLinks = layer.nodes
        .map(
          (node) => `<a class="wb-overview-node" href="${escapeHtml(node.href)}">
            <strong>${escapeHtml(node.name)}</strong>
            <small>${escapeHtml(kindBadgeLabel(node.kind))} · ${escapeHtml(node.subtitle)}</small>
            <small>${escapeHtml(node.summary)}</small>
          </a>`
        )
        .join("\n          ");

      return `<section class="wb-overview-layer is-accent-${escapeHtml(layer.accent)}" id="layer-${escapeHtml(layer.id)}">
        <div class="wb-overview-layer-head">
          <h2>${escapeHtml(layer.number)} · ${escapeHtml(layer.name)}</h2>
          <span>${escapeHtml(layer.nameEn)}</span>
        </div>
        <p style="margin:0;color:var(--muted);font-size:13px;line-height:1.6;">${escapeHtml(layer.summary)}</p>
        ${flowNote}
        <div class="wb-overview-nodes">
          ${nodeLinks}
        </div>
      </section>`;
    })
    .join("\n      ");

  const extensions = architecture.extensions ?? [];
  const extensionsSection = extensions.length
    ? `\n      <section class="wb-overview-layer is-accent-ochre" id="layer-extensions">
        <div class="wb-overview-layer-head">
          <h2>扩展 · 站内其余活跃研究技能与专题</h2>
          <span>EXTENDED SITE ASSETS</span>
        </div>
        <p style="margin:0;color:var(--muted);font-size:13px;line-height:1.6;">以下 4 项站内已收录的研究技能包与软件证据分析专题同样可挂载到 Skill 组合层与 Harness 工具链中协同使用。</p>
        <div class="wb-overview-nodes">
          ${extensions
            .map((ext) => {
              const targetLayer = layerById.get(ext.layerId);
              return `<a class="wb-overview-node" href="${escapeHtml(ext.href)}">
            <strong>${escapeHtml(ext.name)}</strong>
            <small>挂载至 L${escapeHtml(targetLayer.number)} ${escapeHtml(targetLayer.name)} · ${escapeHtml(kindBadgeLabel(ext.kind))}</small>
            <small>${escapeHtml(ext.summary)}</small>
          </a>`;
            })
            .join("\n          ")}
        </div>
      </section>`
    : "";

  const bodyHtml = `
    <nav class="wb-breadcrumb" aria-label="面包屑">
      <a href="/">Skills123 首页</a>
      <span>/</span>
      <span>AI 工作台 6 层学习路径</span>
    </nav>

    <section class="wb-hero is-accent-navy">
      <div class="wb-hero-eyebrow">
        <span class="wb-layer-pill">AI WORKBENCH ARCHITECTURE · 6 LAYERS</span>
      </div>
      <h1>AI 工作台 6 层架构学习路径</h1>
      <p class="wb-hero-sub">从人类 IM 对话入口到业务域、编排平面、执行 Harness、Skill 组合层与前沿模型底座</p>
      <p class="wb-hero-lead">本页把架构图中的 6 个层级、20 个核心节点与站内其余 4 项扩展研究资产全部打通。你可以自顶向下按业务入口切入，也可以自底向上按模型、技能与执行器逐层搭建团队工作台。</p>
      <div class="wb-hero-actions">
        <a class="wb-btn" href="/#workbench-architecture">返回交互架构图</a>
        <a class="wb-btn wb-btn--ghost" href="/packages/development/">Mattpocock 技能包</a>
        <a class="wb-btn wb-btn--ghost" href="/packages/pstack/">PStack 技能包</a>
        <a class="wb-btn wb-btn--ghost" href="/guides/shopify-handbook/">Shopify 独立站手册</a>
      </div>
    </section>

    <main class="wb-overview-grid">
      ${layerSections}${extensionsSection}
    </main>`;

  return pageShell({
    title: "AI 工作台 6 层架构学习路径 · Skills123",
    description: "按人类 IM 交流层、业务层、Harness 编排层、Harness 层、Skill 组合层与模型层系统梳理 20 个核心工作台节点与站内扩展资产。",
    canonicalPath: "/workbench/",
    bodyHtml,
  });
}

function renderNodePage(architecture, node, content) {
  const layers = buildWorkbenchLayers(architecture);
  const detailed = findWorkbenchNode(architecture, node.id);
  const currentLayer = layers.find((layer) => layer.id === node.layerId);
  const allNodes = architecture.nodes;
  const nodeIndex = allNodes.findIndex((item) => item.id === node.id);
  const prevNode = nodeIndex > 0 ? allNodes[nodeIndex - 1] : null;
  const nextNode = nodeIndex < allNodes.length - 1 ? allNodes[nodeIndex + 1] : null;
  const hasCodeBlocks = content.workflowSteps.some((step) => Boolean(step.command));

  const siblingsHtml = currentLayer.nodes
    .map(
      (sibling) => `<li><a href="${escapeHtml(sibling.href)}"${sibling.id === node.id ? ' aria-current="page"' : ""}>${escapeHtml(sibling.name)}<span>${escapeHtml(kindBadgeLabel(sibling.kind))}</span></a></li>`
    )
    .join("\n            ");

  const connectedHtml = detailed.connectedNodes
    .map((target) => {
      const targetLayer = layers.find((l) => l.id === target.layerId);
      return `<li><a href="${escapeHtml(target.href)}">${escapeHtml(target.name)}<span>L${escapeHtml(targetLayer.number)}</span></a></li>`;
    })
    .join("\n            ");

  const tagsHtml = node.tags
    .map((tag) => `<span>${escapeHtml(tag)}</span>`)
    .join("");

  const capsHtml = content.capabilities
    .map(
      (cap) => `<article class="wb-cap-card">
            <h3>${escapeHtml(cap.title)}</h3>
            <p>${escapeHtml(cap.detail)}</p>
          </article>`
    )
    .join("\n          ");

  const stepsHtml = content.workflowSteps
    .map((step, index) => {
      const codeHtml = step.command
        ? `<div class="wb-code-wrap"><pre class="wb-code"><code>${escapeHtml(step.command)}</code></pre><button type="button" class="wb-copy-btn" data-copy-code>复制</button></div>`
        : "";
      return `<li class="wb-step">
            <span class="wb-step-num">${index + 1}</span>
            <div>
              <h3>${escapeHtml(step.title)}</h3>
              <p>${escapeHtml(step.detail)}</p>
              ${codeHtml}
            </div>
          </li>`;
    })
    .join("\n          ");

  const scenariosHtml = content.scenarios
    .map(
      (item) => `<tr><td>${escapeHtml(item.scenario)}</td><td>${escapeHtml(item.outcome)}</td></tr>`
    )
    .join("\n              ");

  const pitfallsHtml = content.pitfalls
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("\n          ");

  const refButtons = (content.references || [])
    .map((ref) => {
      if (isInternalHref(ref.url)) {
        return `<a class="wb-btn wb-btn--ghost" href="${escapeHtml(ref.url)}">${escapeHtml(ref.label)} →</a>`;
      }
      return `<a class="wb-btn wb-btn--ghost" href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ref.label)} ↗</a>`;
    })
    .join("\n          ");

  const pagerHtml = `<nav class="wb-pager" aria-label="相邻架构节点">
        ${prevNode ? `<a href="${escapeHtml(prevNode.href)}"><small>← 上一节点</small><strong>${escapeHtml(prevNode.name)} · ${escapeHtml(prevNode.subtitle)}</strong></a>` : "<span></span>"}
        ${nextNode ? `<a class="is-next" href="${escapeHtml(nextNode.href)}"><small>下一节点 →</small><strong>${escapeHtml(nextNode.name)} · ${escapeHtml(nextNode.subtitle)}</strong></a>` : "<span></span>"}
      </nav>`;

  const bodyHtml = `
    <nav class="wb-breadcrumb" aria-label="面包屑">
      <a href="/">Skills123 首页</a>
      <span>/</span>
      <a href="/workbench/">AI 工作台架构</a>
      <span>/</span>
      <a href="/workbench/#layer-${escapeHtml(currentLayer.id)}">L${escapeHtml(currentLayer.number)} ${escapeHtml(currentLayer.name)}</a>
      <span>/</span>
      <span>${escapeHtml(node.name)}</span>
    </nav>

    <section class="wb-hero is-accent-${escapeHtml(currentLayer.accent)}">
      <div class="wb-hero-eyebrow">
        <span class="wb-layer-pill">LAYER ${escapeHtml(currentLayer.number)} · ${escapeHtml(currentLayer.name)}</span>
        <span class="wb-layer-pill">${escapeHtml(currentLayer.nameEn)}</span>
      </div>
      <h1>${escapeHtml(node.name)}</h1>
      <p class="wb-hero-sub">${escapeHtml(node.subtitle)}</p>
      <p class="wb-hero-lead">${escapeHtml(content.lead)}</p>
      <div class="tags" style="margin-top:14px;">${tagsHtml}</div>
      <div class="wb-hero-actions">
        <a class="wb-btn" href="/?layer=${escapeHtml(currentLayer.id)}#workbench-architecture">返回本层架构视图</a>
        ${refButtons}
      </div>
    </section>

    <div class="wb-layout">
      <aside class="wb-sidebar" aria-label="同层与上下游导航">
        <div class="wb-side-card">
          <h2>同层节点 · L${escapeHtml(currentLayer.number)}</h2>
          <ul class="wb-side-list">
            ${siblingsHtml}
          </ul>
        </div>
        <div class="wb-side-card">
          <h2>上下游关联节点</h2>
          <ul class="wb-side-list">
            ${connectedHtml}
          </ul>
        </div>
      </aside>

      <main class="wb-main">
        <section class="wb-section">
          <h2>在六层工作台中的位置</h2>
          <p>${escapeHtml(content.whyLayer)}</p>
        </section>

        <section class="wb-section">
          <h2>核心能力</h2>
          <div class="wb-cap-grid">
            ${capsHtml}
          </div>
        </section>

        <section class="wb-section">
          <h2>接入与落地步骤</h2>
          <ol class="wb-steps">
            ${stepsHtml}
          </ol>
        </section>

        <section class="wb-section">
          <h2>适用工作场景</h2>
          <table class="wb-table">
            <thead>
              <tr><th>工作场景</th><th>预期产出与协同效果</th></tr>
            </thead>
            <tbody>
              ${scenariosHtml}
            </tbody>
          </table>
        </section>

        <section class="wb-section">
          <h2>边界与避坑提醒</h2>
          <ul class="wb-pitfalls">
            ${pitfallsHtml}
          </ul>
        </section>

        ${pagerHtml}
      </main>
    </div>`;

  return pageShell({
    title: `${node.name}（${currentLayer.name}）· Skills123 AI 工作台`,
    description: node.summary,
    canonicalPath: node.href,
    bodyHtml,
    includeCopyScript: hasCodeBlocks,
  });
}

async function syncFile(filePath, content) {
  if (checkOnly) {
    let existing;
    try {
      existing = await readFile(filePath, "utf8");
    } catch {
      return `missing: ${path.relative(repoRoot, filePath)}`;
    }
    const normalizedExisting = existing.replaceAll("\r\n", "\n");
    const normalizedExpected = content.replaceAll("\r\n", "\n");
    if (normalizedExisting !== normalizedExpected) {
      return `out of sync: ${path.relative(repoRoot, filePath)}`;
    }
    return null;
  }

  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, content, "utf8");
  return null;
}

async function main() {
  const [architecture, guidesContent] = await Promise.all([
    readFile(architectureFile, "utf8").then(JSON.parse),
    readFile(guidesContentFile, "utf8").then(JSON.parse),
  ]);

  validateWorkbenchArchitecture(architecture);

  const outputs = [
    {
      filePath: path.join(siteRoot, "workbench/index.html"),
      html: renderOverviewPage(architecture),
    },
  ];

  const guideNodes = architecture.nodes.filter((node) => node.kind === "workbench-guide");
  for (const node of guideNodes) {
    const content = guidesContent[node.id];
    if (!content) {
      throw new Error(`Missing guide content in docs/workbench-guides.json for node "${node.id}"`);
    }
    outputs.push({
      filePath: path.join(siteRoot, node.href, "index.html"),
      html: renderNodePage(architecture, node, content),
    });
  }

  const diffs = [];
  for (const output of outputs) {
    const diff = await syncFile(output.filePath, output.html);
    if (diff) diffs.push(diff);
  }

  if (checkOnly) {
    if (diffs.length > 0) {
      console.error("Workbench guides check failed:\n" + diffs.join("\n"));
      process.exit(1);
    }
    console.log(`Workbench 架构指南校验通过：${outputs.length} 个页面`);
    return;
  }

  console.log(`Workbench 架构指南已生成：${outputs.length} 个页面`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
