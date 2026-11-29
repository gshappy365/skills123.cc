import { createCatalogueModel } from "./catalogue-model.js?v=20261129-1";
import { searchWorkbenchNodes } from "./workbench-model.js?v=20261129-1";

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
    .map((pkg) => ({ ...pkg, href: packageHref(pkg.id) }));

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
    .map(({ id, name, description, label, articleCount, topicCount, href }) => ({
      id,
      name,
      description,
      label,
      articleCount,
      topicCount,
      href,
    }));

  const workbenchMatches = workbench
    ? searchWorkbenchNodes(workbench, normalizedQuery)
    : [];

  return { packageMatches, skillMatches, guideMatches, workbenchMatches };
}
