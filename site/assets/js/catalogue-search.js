import { createCatalogueModel } from "./catalogue-model.js?v=20261129-2";
import { searchWorkbenchNodes } from "./workbench-model.js?v=20261129-2";

export const PACKAGE_GROUP_ORDER = Object.freeze([
  "development",
  "research",
]);

function normalizedText(values) {
  return values
    .flat(Infinity)
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase();
}

function packageHref(packageId, skillId = null) {
  const base = `/packages/${encodeURIComponent(packageId)}/`;
  return skillId ? `${base}?skill=${encodeURIComponent(skillId)}` : base;
}

// 只有 active 的技能包会出现在首页分组和全局搜索里；archived 的包保留数据与工作台页面，
// 但不再从首页或搜索进入。
const isListed = (pkg) => pkg.status === "active";

export function buildPackageGroups(catalog) {
  const scenarioById = new Map(
    catalog.scenarios.map((scenario) => [scenario.id, scenario])
  );

  return PACKAGE_GROUP_ORDER.map((id) => {
    const scenario = scenarioById.get(id);
    return {
      ...scenario,
      id,
      status: scenario?.status ?? "coming-soon",
      packages: catalog.packages.filter((item) => item.scenario === id),
    };
  });
}

export async function loadPackageSkills(catalog, fetchJson) {
  return (await createCatalogueModel(catalog, fetchJson)).packageSkills;
}

export function searchCatalogue({
  catalog,
  packageSkills,
  guides = [],
  workbench = null,
  query,
}) {
  const normalizedQuery = String(query).trim().toLocaleLowerCase();
  if (!normalizedQuery) {
    return {
      packageMatches: [],
      skillMatches: [],
      guideMatches: [],
      workbenchMatches: [],
    };
  }

  const scenarioById = new Map(
    catalog.scenarios.map((scenario) => [scenario.id, scenario])
  );
  const rawWorkbenchMatches = workbench
    ? searchWorkbenchNodes(workbench, normalizedQuery)
    : [];
  const workbenchByHref = new Map(
    rawWorkbenchMatches.map((node) => [
      node.href,
      {
        nodeId: node.id,
        layerNumber: node.layerNumber,
        layerName: node.layerName,
      },
    ])
  );

  const packageMatches = catalog.packages
    .filter(isListed)
    .filter((pkg) =>
      normalizedText([
        pkg.name,
        pkg.description,
        pkg.tags,
        scenarioById.get(pkg.scenario)?.name,
      ]).includes(normalizedQuery)
    )
    .map((pkg) => {
      const href = packageHref(pkg.id);
      const workbenchLayer = workbenchByHref.get(href);
      return workbenchLayer ? { ...pkg, href, workbenchLayer } : { ...pkg, href };
    });

  const skillMatches = catalog.packages
    .filter(isListed)
    .flatMap((pkg) =>
      (packageSkills[pkg.id] ?? [])
        .filter((skill) =>
          normalizedText([
            skill.id,
            skill.name,
            skill.command,
            skill.description,
            skill.descriptionZh,
            skill.descriptionEn,
            skill.tags,
            pkg.workspace?.groupLabels?.[skill.group],
            skill.requirements,
            skill.outputs,
            skill.environmentVariables?.map((variable) => [variable.name, variable.description]),
          ]).includes(normalizedQuery)
        )
        .map((skill) => ({
          ...skill,
          package: {
            id: pkg.id,
            name: pkg.name,
            scenario: pkg.scenario,
          },
          href: packageHref(pkg.id, skill.id),
        }))
    );

  const guideMatches = guides
    .filter((guide) =>
      normalizedText([
        guide.name,
        guide.description,
        guide.label,
        guide.tags,
      ]).includes(normalizedQuery)
    )
    .map(({ id, name, description, label, articleCount, topicCount, href }) => {
      const workbenchLayer = workbenchByHref.get(href);
      return workbenchLayer
        ? { id, name, description, label, articleCount, topicCount, href, workbenchLayer }
        : { id, name, description, label, articleCount, topicCount, href };
    });

  const claimedHrefs = new Set([
    ...packageMatches.map((item) => item.href),
    ...guideMatches.map((item) => item.href),
  ]);
  const workbenchMatches = rawWorkbenchMatches.filter(
    (node) => !claimedHrefs.has(node.href)
  );

  return { packageMatches, skillMatches, guideMatches, workbenchMatches };
}
