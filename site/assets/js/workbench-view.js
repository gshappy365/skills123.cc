import {
  buildWorkbenchLayers,
  kindBadgeLabel,
} from "./workbench-model.js?v=20261129-1";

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

  return `<article class="workbench-node-card is-${escapeHtml(node.kind)}" data-node-id="${escapeHtml(node.id)}" data-connects="${escapeHtml(connects)}">
    <a class="workbench-node-main" href="${escapeHtml(node.href)}">
      <div class="workbench-node-head">
        <h3>${escapeHtml(node.name)}</h3>
        <span class="workbench-node-badge">${escapeHtml(badge)}</span>
      </div>
      <p class="workbench-node-sub">${escapeHtml(node.subtitle)}</p>
      <p class="workbench-node-summary">${escapeHtml(node.summary)}</p>
      <span class="workbench-node-cta">进入节点 →</span>
    </a>
    ${secondary}
  </article>`;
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
            <div>
              <h3 id="layer-title-${escapeHtml(layer.id)}">${escapeHtml(layer.name)}</h3>
              <p class="workbench-layer-en">${escapeHtml(layer.nameEn)}</p>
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
      <small>6 层 · ${architecture.nodes.length} 节点（${existingCount} 项已有挂载 · ${newCount} 篇新增指南）</small>
      <a class="workbench-overview-link" href="/workbench/">进入 6 层学习路径 →</a>
    </div>
  </header>
  <div class="workbench-filter-bar" role="toolbar" aria-label="按架构层筛选">${filterButtons}</div>
  <div class="workbench-stack">${layerMarkup}</div>`;
  container.setAttribute("aria-busy", "false");
}

export function bindWorkbenchInteractions(container, architecture) {
  let activeLayerId = "all";

  const clearHighlights = () => {
    container.classList.remove("is-highlighting");
    for (const card of container.querySelectorAll(".workbench-node-card")) {
      card.classList.remove("is-hovered", "is-connected");
    }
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
  };

  container.addEventListener("click", (event) => {
    const filterButton = event.target.closest?.("[data-layer-filter]");
    if (!filterButton) return;
    activeLayerId = filterButton.dataset.layerFilter;
    renderWorkbenchArchitecture(container, architecture, activeLayerId);
  });

  container.addEventListener("pointerover", (event) => {
    const card = event.target.closest?.(".workbench-node-card");
    if (card) applyHighlight(card);
  });

  container.addEventListener("pointerout", (event) => {
    const card = event.target.closest?.(".workbench-node-card");
    if (card && !card.contains(event.relatedTarget)) {
      clearHighlights();
    }
  });

  container.addEventListener("focusin", (event) => {
    const card = event.target.closest?.(".workbench-node-card");
    if (card) applyHighlight(card);
  });

  container.addEventListener("focusout", (event) => {
    if (!container.contains(event.relatedTarget)) {
      clearHighlights();
    }
  });
}
