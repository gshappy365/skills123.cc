const ALLOWED_KINDS = new Set([
  "existing-guide",
  "existing-package",
  "workbench-guide",
]);

const ALLOWED_DIRECTIONS = new Set(["up", "down", "both"]);

function assert(condition, message) {
  if (!condition) {
    throw new TypeError(`Invalid workbench architecture: ${message}`);
  }
}

function assertUniqueIds(items, label) {
  const seen = new Set();
  for (const item of items) {
    assert(item && typeof item.id === "string" && item.id.trim(), `${label} is missing an id`);
    assert(!seen.has(item.id), `duplicate ${label} id "${item.id}"`);
    seen.add(item.id);
  }
}

function isInternalPath(value) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//");
}

function normalizedText(values) {
  return values
    .flat(Infinity)
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase();
}

export function validateWorkbenchArchitecture(architecture) {
  assert(architecture && typeof architecture === "object", "architecture must be an object");
  assert(Array.isArray(architecture.layers) && architecture.layers.length > 0, "layers must be a non-empty array");
  assert(Array.isArray(architecture.nodes) && architecture.nodes.length > 0, "nodes must be a non-empty array");

  assertUniqueIds(architecture.layers, "layer");
  assertUniqueIds(architecture.nodes, "node");

  const layerIds = new Set(architecture.layers.map((layer) => layer.id));
  const nodeIds = new Set(architecture.nodes.map((node) => node.id));

  for (const layer of architecture.layers) {
    assert(typeof layer.number === "string" && /^\d{2}$/.test(layer.number), `layer "${layer.id}" has invalid number`);
    assert(typeof layer.name === "string" && layer.name.trim(), `layer "${layer.id}" is missing name`);
    assert(typeof layer.nameEn === "string" && layer.nameEn.trim(), `layer "${layer.id}" is missing nameEn`);
    assert(Array.isArray(layer.flowsToNext), `layer "${layer.id}" flowsToNext must be an array`);
    for (const flow of layer.flowsToNext) {
      assert(ALLOWED_DIRECTIONS.has(flow?.direction), `layer "${layer.id}" has invalid flow direction`);
      assert(typeof flow?.label === "string" && flow.label.trim(), `layer "${layer.id}" has empty flow label`);
    }
  }

  for (const node of architecture.nodes) {
    assert(layerIds.has(node.layerId), `node "${node.id}" has unknown layerId "${node.layerId}"`);
    assert(ALLOWED_KINDS.has(node.kind), `node "${node.id}" has invalid kind "${node.kind}"`);
    assert(isInternalPath(node.href), `node "${node.id}" has invalid internal href "${node.href}"`);
    if (node.secondaryHref !== undefined) {
      assert(isInternalPath(node.secondaryHref), `node "${node.id}" has invalid secondaryHref`);
    }
    if (node.officialUrl !== undefined) {
      assert(/^https:\/\//.test(node.officialUrl), `node "${node.id}" has invalid officialUrl`);
    }
    assert(typeof node.name === "string" && node.name.trim(), `node "${node.id}" is missing name`);
    assert(typeof node.summary === "string" && node.summary.trim(), `node "${node.id}" is missing summary`);
    assert(Array.isArray(node.tags) && node.tags.length > 0, `node "${node.id}" must declare tags`);
    assert(Array.isArray(node.connectsTo), `node "${node.id}" connectsTo must be an array`);
    for (const targetId of node.connectsTo) {
      assert(nodeIds.has(targetId), `node "${node.id}" connects to unknown node "${targetId}"`);
      assert(targetId !== node.id, `node "${node.id}" cannot connect to itself`);
    }
  }

  if (architecture.extensions !== undefined) {
    assert(Array.isArray(architecture.extensions), "extensions must be an array");
    assertUniqueIds(architecture.extensions, "extension");
    for (const ext of architecture.extensions) {
      assert(layerIds.has(ext.layerId), `extension "${ext.id}" has unknown layerId "${ext.layerId}"`);
      assert(ALLOWED_KINDS.has(ext.kind), `extension "${ext.id}" has invalid kind "${ext.kind}"`);
      assert(isInternalPath(ext.href), `extension "${ext.id}" has invalid internal href "${ext.href}"`);
      assert(typeof ext.name === "string" && ext.name.trim(), `extension "${ext.id}" is missing name`);
      assert(typeof ext.summary === "string" && ext.summary.trim(), `extension "${ext.id}" is missing summary`);
    }
  }

  return architecture;
}

export function buildWorkbenchLayers(architecture) {
  validateWorkbenchArchitecture(architecture);
  const nodesByLayer = new Map(architecture.layers.map((layer) => [layer.id, []]));
  for (const node of architecture.nodes) {
    nodesByLayer.get(node.layerId).push(node);
  }
  return architecture.layers.map((layer) => ({
    ...layer,
    nodes: nodesByLayer.get(layer.id),
  }));
}

export function findWorkbenchNode(architecture, nodeId) {
  validateWorkbenchArchitecture(architecture);
  const node = architecture.nodes.find((item) => item.id === nodeId);
  if (!node) return null;
  const layer = architecture.layers.find((item) => item.id === node.layerId);
  const nodeById = new Map(architecture.nodes.map((item) => [item.id, item]));
  return {
    ...node,
    layer,
    connectedNodes: node.connectsTo.map((id) => nodeById.get(id)).filter(Boolean),
  };
}

export function kindBadgeLabel(kind) {
  switch (kind) {
    case "existing-guide":
      return "已有专题";
    case "existing-package":
      return "已有技能包";
    case "workbench-guide":
      return "架构指南";
    default:
      return "架构节点";
  }
}

export function searchWorkbenchNodes(architecture, query) {
  if (!architecture) return [];
  validateWorkbenchArchitecture(architecture);
  const normalizedQuery = String(query ?? "").trim().toLocaleLowerCase();
  if (!normalizedQuery) return [];

  const layerById = new Map(architecture.layers.map((layer) => [layer.id, layer]));
  return architecture.nodes
    .filter((node) => {
      const layer = layerById.get(node.layerId);
      return normalizedText([
        node.id,
        node.name,
        node.subtitle,
        node.summary,
        node.tags,
        layer?.name,
        layer?.nameEn,
      ]).includes(normalizedQuery);
    })
    .map((node) => {
      const layer = layerById.get(node.layerId);
      return {
        ...node,
        layerNumber: layer.number,
        layerName: layer.name,
        kindLabel: kindBadgeLabel(node.kind),
      };
    });
}
