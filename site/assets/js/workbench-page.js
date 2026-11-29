import {
  buildWorkbenchModel,
  createWorkbenchLookup,
  renderWorkbenchLayers,
  renderWorkbenchList,
  renderWorkbenchUnmapped,
} from "./workbench-architecture.js?v=20261129-3";

// 架构页有 #workbench-stack；业务列表页有 #workbench-list[data-node]。
const elements = {
  stack: document.querySelector("#workbench-stack"),
  unmapped: document.querySelector("#workbench-unmapped"),
  toggle: document.querySelector("#workbench-site-toggle"),
  list: document.querySelector("#workbench-list"),
};

async function fetchJson(url) {
  return fetch(url).then((response) => response.json());
}

async function loadModel() {
  const [workbench, catalog, guides] = await Promise.all([
    fetchJson("/assets/data/workbench.json?v=20261129-3"),
    fetchJson("/assets/data/catalog.json?v=20261115-1"),
    fetchJson("/assets/data/guides.json?v=20261114-2"),
  ]);
  return buildWorkbenchModel(workbench, createWorkbenchLookup({ catalog, guides }));
}

function highlightTarget() {
  elements.stack.querySelectorAll(".is-target").forEach((item) => item.classList.remove("is-target"));
  // 非法的百分号编码会让 decodeURIComponent 抛错，此时不高亮任何节点。
  let id = location.hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    return;
  }
  const target = id ? elements.stack.querySelector(`#${CSS.escape(id)}`) : null;
  if (!target) return;
  target.classList.add("is-target");
  target.scrollIntoView({ block: "center" });
}

function bindEvents() {
  elements.toggle.addEventListener("click", () => {
    const pressed = elements.toggle.getAttribute("aria-pressed") !== "true";
    elements.toggle.setAttribute("aria-pressed", String(pressed));
    elements.stack.classList.toggle("is-site-only", pressed);
  });
  window.addEventListener("hashchange", highlightTarget);
}

function fail(message) {
  console.error(message);
  const container = elements.stack ?? elements.list;
  container.setAttribute("aria-busy", "false");
  const notice = `<p class="workbench-load-error">${message}</p>`;
  container.innerHTML = elements.stack ? `<li>${notice}</li>` : notice;
}

async function init() {
  const model = await loadModel();
  if (elements.list) {
    elements.list.innerHTML = renderWorkbenchList(model, elements.list.dataset.node);
    elements.list.setAttribute("aria-busy", "false");
    return;
  }
  elements.stack.innerHTML = renderWorkbenchLayers(model);
  elements.stack.setAttribute("aria-busy", "false");
  elements.unmapped.innerHTML = renderWorkbenchUnmapped(model);
  bindEvents();
  highlightTarget();
}

init().catch((error) => {
  fail(error instanceof Error ? error.message : String(error));
});
