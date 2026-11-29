import {
  buildWorkbenchModel,
  createWorkbenchLookup,
  renderWorkbenchLayers,
  renderWorkbenchUnmapped,
} from "./workbench-architecture.js?v=20261129-1";

const elements = {
  stack: document.querySelector("#workbench-stack"),
  unmapped: document.querySelector("#workbench-unmapped"),
  toggle: document.querySelector("#workbench-site-toggle"),
};

async function fetchJson(url) {
  return fetch(url).then((response) => response.json());
}

async function loadModel() {
  const [workbench, catalog, guides] = await Promise.all([
    fetchJson("/assets/data/workbench.json?v=20261129-1"),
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

async function init() {
  const model = await loadModel();
  elements.stack.innerHTML = renderWorkbenchLayers(model);
  elements.stack.setAttribute("aria-busy", "false");
  elements.unmapped.innerHTML = renderWorkbenchUnmapped(model);
  bindEvents();
  highlightTarget();
}

init().catch((error) => {
  console.error(error);
  elements.stack.setAttribute("aria-busy", "false");
  elements.stack.innerHTML = '<li class="workbench-load-error">架构图暂时无法加载，请稍后重试。</li>';
});
