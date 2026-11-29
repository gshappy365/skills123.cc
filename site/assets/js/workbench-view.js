import {
  buildWorkbenchLayers,
  kindBadgeLabel,
} from "./workbench-model.js?v=20261129-2";

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function flowArrow(direction) {
  if (direction === "up") return "↑";
  if (direction === "both") return "⇅";
  return "↓";
}

function renderFlowConnector(layer) {
  if (!layer.flowsToNext.length) return "";
  const items = layer.flowsToNext
    .map(
      (flow) =>
        `<span class="workbench-flow-pill is-${escapeHtml(flow.direction)}"><em>${flowArrow(flow.direction)}</em>${escapeHtml(flow.label)}</span>`
    )
    .join("");
  return `<div class="workbench-flow-rail" aria-hidden="true">${items}</div>`;
}

function renderNodeCard(node) {
  const badge = kindBadgeLabel(node.kind);
  const connects = node.connectsTo.join(",");
  const secondary = node.secondaryHref
    ? `<a class="workbench-node-secondary" href="${escapeHtml(node.secondaryHref)}">${escapeHtml(node.secondaryLabel || "配套手册")} →</a>`
    : "";
  const pinButton = node.connectsTo.length
    ? `<button type="button" class="workbench-node-link-btn" data-pin-node="${escapeHtml(node.id)}" aria-pressed="false" title="查看跨层关联节点">关联 (${node.connectsTo.length})</button>`
    : "";

  return `<article class="workbench-node-card is-${escapeHtml(node.kind)}" data-node-id="${escapeHtml(node.id)}" data-connects="${escapeHtml(connects)}">
    <a class="workbench-node-main" href="${escapeHtml(node.href)}" title="${escapeHtml(node.summary)}">
      <div class="workbench-node-head">
        <h3>${escapeHtml(node.name)}</h3>
        <span class="workbench-node-badge">${escapeHtml(badge)}</span>
      </div>
      <p class="workbench-node-sub">${escapeHtml(node.subtitle)}</p>
    </a>
    <div class="workbench-node-foot">
      <a class="workbench-node-cta" href="${escapeHtml(node.href)}">进入 →</a>
      ${secondary}
      ${pinButton}
    </div>
  </article>`;
}

function renderExtensions(architecture, activeLayerId) {
  const extensions = architecture.extensions ?? [];
  if (!extensions.length) return "";
  const visible =
    activeLayerId === "all"
      ? extensions
      : extensions.filter((item) => item.layerId === activeLayerId);
  if (!visible.length) return "";

  const layerById = new Map(architecture.layers.map((layer) => [layer.id, layer]));
  const cards = visible
    .map((item) => {
      const layer = layerById.get(item.layerId);
      return `<a class="workbench-ext-chip" href="${escapeHtml(item.href)}">
        <span class="workbench-ext-layer">L${escapeHtml(layer.number)}</span>
        <strong>${escapeHtml(item.name)}</strong>
        <small>${escapeHtml(kindBadgeLabel(item.kind))}</small>
      </a>`;
    })
    .join("");

  return `<aside class="workbench-extensions-bar" aria-label="站内扩展研究技能与专题">
    <div class="workbench-extensions-head">
      <strong>站内扩展资产</strong>
      <span>其余已收录的研究技能包与专题</span>
    </div>
    <div class="workbench-extensions-list">${cards}</div>
  </aside>`;
}

export function resolveLayerParam(architecture, search = location.search) {
  const requested = new URLSearchParams(search).get("layer");
  if (!requested) return "all";
  return architecture.layers.some((layer) => layer.id === requested)
    ? requested
    : "all";
}

export function renderWorkbenchArchitecture(container, architecture, activeLayerId = "all") {
  const layers = buildWorkbenchLayers(architecture);
  const existingCount = architecture.nodes.filter((n) => n.kind !== "workbench-guide").length;
  const newCount = architecture.nodes.length - existingCount;
  const visibleLayers =
    activeLayerId === "all"
      ? layers
      : layers.filter((layer) => layer.id === activeLayerId);

  const filterButtons = [
    `<button type="button" class="workbench-filter-btn${activeLayerId === "all" ? " is-active" : ""}" data-layer-filter="all" aria-pressed="${activeLayerId === "all"}">全部 6 层</button>`,
    ...layers.map(
      (layer) =>
        `<button type="button" class="workbench-filter-btn${activeLayerId === layer.id ? " is-active" : ""}" data-layer-filter="${escapeHtml(layer.id)}" aria-pressed="${activeLayerId === layer.id}"><span>${escapeHtml(layer.number)}</span>${escapeHtml(layer.name)}</button>`
    ),
  ].join("");

  const layerMarkup = visibleLayers
    .map((layer, index) => {
      const showConnector = activeLayerId === "all" && index < visibleLayers.length - 1;
      return `<div class="workbench-layer-block">
        <section class="workbench-layer is-accent-${escapeHtml(layer.accent)}" data-layer-id="${escapeHtml(layer.id)}" aria-labelledby="layer-title-${escapeHtml(layer.id)}">
          <div class="workbench-layer-meta">
            <span class="workbench-layer-num">${escapeHtml(layer.number)}</span>
            <div class="workbench-layer-titles">
              <h3 id="layer-title-${escapeHtml(layer.id)}">${escapeHtml(layer.name)}</h3>
              <span class="workbench-layer-en">${escapeHtml(layer.nameEn)}</span>
            </div>
            <p class="workbench-layer-desc">${escapeHtml(layer.summary)}</p>
          </div>
          <div class="workbench-node-grid is-cols-${Math.min(layer.nodes.length, 5)}">
            ${layer.nodes.map(renderNodeCard).join("")}
          </div>
        </section>
        ${showConnector ? renderFlowConnector(layer) : ""}
      </div>`;
    })
    .join("");

  container.innerHTML = `<header class="workbench-section-header">
    <div>
      <span>00</span>
      <div>
        <h2 id="workbench-architecture-title">${escapeHtml(architecture.title)}</h2>
        <p>${escapeHtml(architecture.subtitle)}</p>
      </div>
    </div>
    <div class="workbench-header-meta">
      <small>6 层 · ${architecture.nodes.length} 节点（${existingCount} 项挂载 · ${newCount} 篇指南）</small>
      <a class="workbench-overview-link" href="/workbench/">6 层学习路径 →</a>
    </div>
  </header>
  <div class="workbench-filter-bar" role="toolbar" aria-label="按架构层筛选">${filterButtons}</div>
  <div class="workbench-stack">${layerMarkup}</div>
  ${renderExtensions(architecture, activeLayerId)}`;
  container.setAttribute("aria-busy", "false");
}

export function bindWorkbenchInteractions(container, architecture) {
  let activeLayerId = resolveLayerParam(architecture);
  let pinnedNodeId = null;

  const syncLayerUrl = (layerId) => {
    const nextUrl = new URL(location.href);
    if (layerId && layerId !== "all") nextUrl.searchParams.set("layer", layerId);
    else nextUrl.searchParams.delete("layer");
    history.replaceState({}, "", nextUrl);
  };

  const syncPinButtons = () => {
    for (const btn of container.querySelectorAll("[data-pin-node]")) {
      const pressed = btn.dataset.pinNode === pinnedNodeId;
      btn.setAttribute("aria-pressed", String(pressed));
      btn.classList.toggle("is-active", pressed);
    }
  };

  const clearHighlights = () => {
    container.classList.remove("is-highlighting");
    for (const card of container.querySelectorAll(".workbench-node-card")) {
      card.classList.remove("is-hovered", "is-connected");
    }
    syncPinButtons();
  };

  const applyHighlight = (card) => {
    if (!card) return;
    const connected = new Set(
      (card.dataset.connects || "").split(",").filter(Boolean)
    );
    container.classList.add("is-highlighting");
    for (const item of container.querySelectorAll(".workbench-node-card")) {
      const id = item.dataset.nodeId;
      item.classList.toggle("is-hovered", item === card);
      item.classList.toggle("is-connected", connected.has(id));
    }
    syncPinButtons();
  };

  const restorePinnedOrClear = () => {
    if (pinnedNodeId) {
      const pinnedCard = container.querySelector(
        `.workbench-node-card[data-node-id="${CSS.escape(pinnedNodeId)}"]`
      );
      if (pinnedCard) {
        applyHighlight(pinnedCard);
        return;
      }
      pinnedNodeId = null;
    }
    clearHighlights();
  };

  renderWorkbenchArchitecture(container, architecture, activeLayerId);

  container.addEventListener("click", (event) => {
    const filterButton = event.target.closest?.("[data-layer-filter]");
    if (filterButton) {
      activeLayerId = filterButton.dataset.layerFilter;
      pinnedNodeId = null;
      syncLayerUrl(activeLayerId);
      renderWorkbenchArchitecture(container, architecture, activeLayerId);
      return;
    }

    const pinButton = event.target.closest?.("[data-pin-node]");
    if (pinButton) {
      const nodeId = pinButton.dataset.pinNode;
      pinnedNodeId = pinnedNodeId === nodeId ? null : nodeId;
      restorePinnedOrClear();
    }
  });

  container.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && pinnedNodeId) {
      pinnedNodeId = null;
      clearHighlights();
    }
  });

  container.addEventListener("pointerover", (event) => {
    if (pinnedNodeId) return;
    const card = event.target.closest?.(".workbench-node-card");
    if (card) applyHighlight(card);
  });

  container.addEventListener("pointerout", (event) => {
    if (pinnedNodeId) return;
    const card = event.target.closest?.(".workbench-node-card");
    if (card && !card.contains(event.relatedTarget)) {
      clearHighlights();
    }
  });

  container.addEventListener("focusin", (event) => {
    if (pinnedNodeId) return;
    const card = event.target.closest?.(".workbench-node-card");
    if (card) applyHighlight(card);
  });

  container.addEventListener("focusout", (event) => {
    if (pinnedNodeId) return;
    if (!container.contains(event.relatedTarget)) {
      clearHighlights();
    }
  });

  window.addEventListener("popstate", () => {
    const nextLayer = resolveLayerParam(architecture);
    if (nextLayer !== activeLayerId) {
      activeLayerId = nextLayer;
      pinnedNodeId = null;
      renderWorkbenchArchitecture(container, architecture, activeLayerId);
    }
  });
}
