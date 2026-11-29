// AI 工作台架构：七层结构的纯数据模块。
// 数据来自 /assets/data/workbench.json，站内内容通过 catalog.json 与 guides.json 的 ID 解析，
// 页面组件不持有任何节点专属判断。

export const WORKBENCH_PATH = "/workbench/";

const ARROW = { down: "↓", up: "↑", both: "↕" };

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizedText(values) {
  return values
    .flat(Infinity)
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase();
}

function siteKey(ref) {
  return `${ref.type}:${ref.id}`;
}

export function workbenchNodeDomId(nodeId) {
  return `node-${nodeId}`;
}

// 站内技能包与专题知识库的统一查找表，键形如 "package:pstack"。
export function createWorkbenchLookup({ catalog, guides = [] }) {
  const lookup = new Map();
  for (const pkg of catalog.packages) {
    lookup.set(`package:${pkg.id}`, {
      type: "package",
      label: pkg.name,
      href: `/packages/${encodeURIComponent(pkg.id)}/`,
      description: pkg.description,
      skillCount: pkg.skillCount,
      tagCount: pkg.tags.length,
      status: pkg.status,
    });
  }
  for (const guide of guides) {
    lookup.set(`guide:${guide.id}`, {
      type: "guide",
      label: guide.name,
      href: guide.href,
      description: guide.description,
      articleCount: guide.articleCount,
      topicCount: guide.topicCount,
      status: "active",
    });
  }
  return lookup;
}

function resolveSiteLinks(refs, lookup, nodeId) {
  return (refs ?? []).map((ref) => {
    const entry = lookup.get(siteKey(ref));
    if (!entry) throw new Error(`workbench node "${nodeId}" references unknown site content ${siteKey(ref)}`);
    if (entry.status !== "active") throw new Error(`workbench node "${nodeId}" references archived site content ${siteKey(ref)}`);
    return { ...entry };
  });
}

export function workbenchListPath(nodeId) {
  return `${WORKBENCH_PATH}${encodeURIComponent(nodeId)}/`;
}

// 节点的外部链接。只有一个时名称本身就是链接；多个时每个链接必须带显示名称。
function resolveLinks(links, node) {
  return (links ?? []).map((link) => {
    if (!/^https:\/\//.test(link.href ?? "")) throw new Error(`workbench node "${node.id}" has a link without an https address`);
    if (links.length > 1 && !link.label) {
      throw new Error(`workbench node "${node.id}" has several links; every link needs a label`);
    }
    return { label: link.label ?? node.name, href: link.href };
  });
}

export function findWorkbenchNode(model, nodeId) {
  return model.layers.flatMap((layer) => layer.nodes).find((node) => node.id === nodeId) ?? null;
}

export function buildWorkbenchModel(workbench, lookup) {
  const layerIndexById = new Map(workbench.layers.map((layer, index) => [layer.id, index]));
  if (layerIndexById.size !== workbench.layers.length) throw new Error("workbench layer ids must be unique");

  const seenNodes = new Set();
  const layers = workbench.layers.map((layer) => ({
    ...layer,
    nodes: layer.nodes.map((node) => {
      if (seenNodes.has(node.id)) throw new Error(`workbench node id "${node.id}" must be unique`);
      seenNodes.add(node.id);
      const siteLinks = resolveSiteLinks(node.siteRefs, lookup, node.id);
      if (node.listPage && !siteLinks.length) throw new Error(`workbench node "${node.id}" declares a list page without site content`);
      const links = resolveLinks(node.links, node);
      return {
        ...node,
        domId: workbenchNodeDomId(node.id),
        siteLinks,
        links,
        listPath: node.listPage ? workbenchListPath(node.id) : null,
      };
    }),
  }));

  const flows = workbench.flows.map((flow) => {
    const upper = layerIndexById.get(flow.from);
    const lower = layerIndexById.get(flow.to);
    if (upper === undefined || lower === undefined) throw new Error(`workbench flow ${flow.from}->${flow.to} names an unknown layer`);
    if (lower - upper !== 1) throw new Error(`workbench flow ${flow.from}->${flow.to} must connect adjacent layers, upper first`);
    return flow;
  });

  // 连接条只画在相邻两层之间，顺序与层顺序一致。
  const connectors = layers.slice(1).map((lower, index) => ({
    between: [layers[index].id, lower.id],
    flows: flows
      .filter((flow) => flow.from === layers[index].id && flow.to === lower.id)
      .map((flow) => ({
        arrow: ARROW[flow.direction] ?? ARROW.both,
        label: flow.label,
        inferred: flow.source === "inferred",
      })),
  }));

  const unmapped = (workbench.unmapped ?? []).map((entry) => {
    const target = lookup.get(siteKey(entry));
    if (!target) throw new Error(`workbench unmapped entry names unknown site content ${siteKey(entry)}`);
    if (target.status !== "active") throw new Error(`workbench unmapped entry names archived site content ${siteKey(entry)}`);
    return { label: target.label, href: target.href, reason: entry.reason };
  });

  return { ...workbench, layers, connectors, unmapped };
}

// 返回未被架构覆盖的站内内容键：既不是节点站内链接，也不在 unmapped 里。
// 只给测试用，新增技能包或专题时提醒维护者给它定位。
export function findUncoveredWorkbenchContent(workbench, lookup) {
  const covered = new Set([
    ...workbench.layers.flatMap((layer) => layer.nodes.flatMap((node) => (node.siteRefs ?? []).map(siteKey))),
    ...(workbench.unmapped ?? []).map(siteKey),
  ]);
  return [...lookup.keys()].filter(
    (key) => lookup.get(key).status === "active" && !covered.has(key)
  );
}

function nodeHtml(node) {
  // 名称的链接顺序：列表页 → 唯一的外部链接 → 纯文本。
  const name = node.listPath
    ? `<a class="workbench-node-name" href="${escapeHtml(node.listPath)}">${escapeHtml(node.name)}</a>`
    : node.links.length === 1
      ? `<a class="workbench-node-name" href="${escapeHtml(node.links[0].href)}" target="_blank" rel="noopener">${escapeHtml(node.name)}</a>`
      : `<span class="workbench-node-name">${escapeHtml(node.name)}</span>`;
  const vendor = node.vendor ? `<small>${escapeHtml(node.vendor)}</small>` : "";
  const detail = node.detail ? `<p>${escapeHtml(node.detail)}</p>` : "";
  // 多个外部链接时名称不能是链接，改为在节点下方逐个列出。
  const official = node.links.length > 1
    ? `<div class="workbench-node-site"><span>官网</span>${node.links
        .map((link) => `<a href="${escapeHtml(link.href)}" target="_blank" rel="noopener">${escapeHtml(link.label)}</a>`)
        .join("")}</div>`
    : "";
  const siteLinks = node.listPath
    ? `<div class="workbench-node-site"><a class="workbench-list-link" href="${escapeHtml(node.listPath)}">${node.siteLinks.length} 项站内内容 · 查看列表 →</a></div>`
      : node.siteLinks.length
        ? `<div class="workbench-node-site"><span>站内</span>${node.siteLinks
            .map((link) => `<a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`)
            .join("")}</div>`
        : "";
  return `<li class="workbench-node${node.siteLinks.length ? " has-site" : ""}" id="${escapeHtml(node.domId)}">
    <div class="workbench-node-head">${name}${vendor}</div>
    ${detail}${official}${siteLinks}
  </li>`;
}

// 业务列表页：把一个节点引用的站内内容按首页技能包行的样式列出来。
// 行的类名沿用 package-index-row，样式来自 package-navigation.css。
export function renderWorkbenchList(model, nodeId) {
  const node = findWorkbenchNode(model, nodeId);
  if (!node) throw new Error(`workbench has no node "${nodeId}"`);
  return node.siteLinks
    .map((link) => {
      const [primary, secondary] =
        link.type === "package"
          ? [`${link.skillCount} SKILLS`, `${link.tagCount} TAGS`]
          : [`${link.articleCount} ARTICLES`, `${link.topicCount} TOPICS`];
      const action = link.type === "package" ? "进入工作台 →" : "进入专题 →";
      return `<a class="package-index-row" href="${escapeHtml(link.href)}">
        <h3>${escapeHtml(link.label)}</h3>
        <p>${escapeHtml(link.description)}</p>
        <span class="package-metrics">${escapeHtml(primary)}<br>${escapeHtml(secondary)}</span>
        <strong>${action}</strong>
      </a>`;
    })
    .join("");
}

function connectorHtml(connector) {
  return `<li class="workbench-connector">
    ${connector.flows
      .map(
        (flow) =>
          `<span><b aria-hidden="true">${flow.arrow}</b>${escapeHtml(flow.label)}${
            flow.inferred ? '<span class="workbench-inferred">推断</span>' : ""
          }</span>`
      )
      .join("")}
  </li>`;
}

function layerHtml(layer) {
  return `<li class="workbench-layer${layer.nodes.some((node) => node.siteLinks.length) ? " has-site" : ""}" id="${escapeHtml(layer.id)}" data-layer="${escapeHtml(layer.id)}">
    <div class="workbench-layer-head">
      <span class="workbench-layer-order">${String(layer.order).padStart(2, "0")}</span>
      <h2>${escapeHtml(layer.name)}</h2>
      <small lang="en">${escapeHtml(layer.nameEn)}</small>
      <p>${escapeHtml(layer.role)}</p>
    </div>
    <ul class="workbench-nodes" role="list">
      ${layer.nodes.map(nodeHtml).join("")}
    </ul>
  </li>`;
}

// 层与连接条，按层的顺序交替排列。调用方提供 <ol class="workbench-stack"> 容器。
export function renderWorkbenchLayers(model) {
  const items = [];
  model.layers.forEach((layer, index) => {
    if (index > 0) items.push(connectorHtml(model.connectors[index - 1]));
    items.push(layerHtml(layer));
  });
  return items.join("");
}

export function renderWorkbenchUnmapped(model) {
  if (!model.unmapped.length) return "";
  return `<section class="workbench-unmapped" aria-labelledby="workbench-unmapped-title">
    <h2 id="workbench-unmapped-title">图中暂无对应层的站内内容</h2>
    <ul role="list">
      ${model.unmapped
        .map(
          (entry) => `<li><a href="${escapeHtml(entry.href)}">${escapeHtml(entry.label)}</a><span>${escapeHtml(entry.reason)}</span></li>`
        )
        .join("")}
    </ul>
  </section>`;
}

// 首页用的七层摘要条，每层一个直达链接。调用方提供 <ol class="workbench-strip"> 容器。
export function renderWorkbenchStrip(model) {
  return model.layers
    .map(
      (layer) => `<li data-layer="${escapeHtml(layer.id)}"><a href="${WORKBENCH_PATH}#${escapeHtml(layer.id)}">
        <span>${String(layer.order).padStart(2, "0")}</span>
        <strong>${escapeHtml(layer.name)}</strong>
        <small>${escapeHtml(layer.nodes.map((node) => node.name).join(" · "))}</small>
      </a></li>`
    )
    .join("");
}

export function searchWorkbench(model, query) {
  if (!model) return [];
  const normalizedQuery = String(query).trim().toLocaleLowerCase();
  if (!normalizedQuery) return [];

  return model.layers.flatMap((layer) =>
    layer.nodes
      .filter((node) =>
        normalizedText([
          node.name,
          node.vendor,
          node.detail,
          node.links.map((link) => link.label),
          layer.name,
          layer.nameEn,
          node.siteLinks.map((link) => link.label),
        ]).includes(normalizedQuery)
      )
      .map((node) => ({
        id: node.id,
        name: node.name,
        detail: node.detail,
        layerName: layer.name,
        href: `${WORKBENCH_PATH}#${node.domId}`,
      }))
  );
}
