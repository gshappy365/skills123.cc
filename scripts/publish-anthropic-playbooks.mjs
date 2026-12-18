#!/usr/bin/env node
/**
 * Publish the two archived Anthropic Chinese reader snapshots into site/guides/.
 * Inputs live under docs/<id>-source/source/. Output is committed static HTML.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile, copyFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { applyMarginBands } from "./margin-bands.mjs";
import { foundersPlaybookDeck } from "./founders-playbook-visuals.mjs";
import { ideasIntoAiAgentsDeck } from "./ideas-into-ai-agents-visuals.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));

const guides = [
  {
    id: "ideas-into-ai-agents",
    title: "Anthropic 工程师如何将构想落地为 AI 智能体",
    description:
      "Anthropic 前线部署工程师团队的实战方法论：详解如何通过 5 个阶段、13 个步骤，推动大型企业里的 AI 智能体从构想走向正式上线与持续运营。",
    sourceUrl: "https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents",
    brandHref: "#main",
    footer: "非官方中文整理 · 原文 Anthropic / Abby Sticha · 本地 HTML 阅读版",
    images: true,
    marginDeck: ideasIntoAiAgentsDeck,
  },
  {
    id: "founders-playbook",
    title: "创业者实战手册：打造 AI 原生初创公司",
    description:
      "Anthropic《The Founder's Playbook》中文译本：按构想、MVP、发布与规模化四个阶段，说明如何把 AI 当作创业的核心基础设施。",
    sourceUrl: "https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup",
    brandHref: "#cover",
    footer: "非官方中文整理 · 原文 Anthropic · 本地 HTML 阅读版",
    images: false,
    marginDeck: foundersPlaybookDeck,
  },
];

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function sectionsFrom(html, prefix, title) {
  const sections = [];
  const heading = /<h([2-4])([^>]*)>([\s\S]*?)<\/h\1>/gi;
  for (const match of html.matchAll(heading)) {
    const id = /\bid="([^"]+)"/.exec(match[2]);
    if (!id) continue;
    const label = match[3].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    if (!label) continue;
    sections.push({
      label: `${title} › ${label}`,
      hint: match[1] === "2" ? "章节" : "小节",
      keywords: label,
      href: `${prefix}#${id[1]}`,
    });
  }
  return sections;
}

function adapt(html, guide, sectionVersion) {
  const prefix = `/guides/${guide.id}/`;
  const canonical = `https://skills123.cc${prefix}`;
  let next = html;
  next = next.replace(
    `<title>${guide.title}</title>`,
    `<title>${guide.title} · Skills123</title>`
  );
  next = next.replace(
    `<meta name="description" content="${guide.description}">`,
    `<meta name="description" content="${guide.description}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Skills123">
  <meta property="og:title" content="${guide.title}">
  <meta property="og:description" content="${guide.description}">
  <meta property="og:url" content="${canonical}">`
  );
  next = next.replace(
    "    @media (max-width: 900px) {",
    `    .site-up {
      display: inline-flex; align-items: center; height: 32px; padding: 0 10px;
      border: 1px solid var(--line-strong); border-radius: 8px; color: var(--ink);
      text-decoration: none; font: 600 13px/1 ui-sans-serif, system-ui, sans-serif; white-space: nowrap;
    }
    .site-up:hover { border-color: var(--brand-line); color: var(--brand); }
    @media (max-width: 720px) {
      .top-end .source-link { display: none; }
      .search-btn span, .search-btn kbd { display: none; }
      .search-btn { min-width: 32px; padding: 0 8px; flex: 0 0 auto; }
    }
    @media (max-width: 900px) {`
  );
  next = next.replace(
    `<a class="brand" href="${guide.brandHref}">`,
    `<a class="brand" href="${prefix}">`
  );
  next = next.replace(
    `<div class="top-end">`,
    `<div class="top-end">
      <a class="site-up" href="/" aria-label="返回 Skills123 主页">← Skills123</a>`
  );
  next = next.replace(
    `class="ghost" href="${guide.sourceUrl}"`,
    `class="ghost source-link" href="${guide.sourceUrl}"`
  );
  if (guide.images) {
    next = next.replaceAll('src="images/', `src="${prefix}images/`);
  }
  next = next.replace(
    `<footer class="foot">${guide.footer}</footer>`,
    `<footer class="foot">非官方中文整理 · 原文 <a href="${guide.sourceUrl}" target="_blank" rel="noreferrer">Anthropic</a> · Skills123 专题知识库归档 · 非商业中文译本</footer>`
  );
  next = next.replace(
    "<body>",
    `<body data-sections="${prefix}search-sections.json?v=${sectionVersion}">`
  );
  return next;
}

async function publish(guide) {
  const prefix = `/guides/${guide.id}/`;
  const sourceDir = path.join(root, "docs", `${guide.id}-source`, "source");
  const outDir = path.join(root, "site", "guides", guide.id);
  await mkdir(outDir, { recursive: true });
  const sourceHtml = await readFile(path.join(sourceDir, "index.html"), "utf8");
  const sections = sectionsFrom(sourceHtml, prefix, guide.title);
  if (sections.length < 10) {
    throw new Error(`${guide.id} search sections too short: ${sections.length}`);
  }
  const sectionBytes = Buffer.from(`${JSON.stringify(sections)}\n`);
  const version = sha256(sectionBytes).slice(0, 16);
  const adapted = adapt(sourceHtml, guide, version);
  const { html, report } = guide.marginDeck
    ? applyMarginBands(adapted, guide.marginDeck)
    : { html: adapted, report: null };
  if (!html.includes(`data-sections="${prefix}search-sections.json?v=${version}"`)) {
    throw new Error(`${guide.id} search stamp missing`);
  }
  if (!html.includes(`href="${prefix}"`) || !html.includes('href="/"')) {
    throw new Error(`${guide.id} host links missing`);
  }
  await writeFile(path.join(outDir, "index.html"), html);
  await writeFile(path.join(outDir, "search-sections.json"), sectionBytes);
  if (guide.images) {
    const imageDir = path.join(outDir, "images");
    await mkdir(imageDir, { recursive: true });
    for (const name of await readdir(path.join(sourceDir, "images"))) {
      await copyFile(path.join(sourceDir, "images", name), path.join(imageDir, name));
    }
  }
  console.log(`${guide.id}: ${sections.length} sections, stamp ${version}`);
  if (report) {
    console.log(
      `  margin-bands: ${report.bandCount} bands, S=${report.tiers.S} M=${report.tiers.M} L=${report.tiers.L}, lightOnly=${report.lightOnlyApplied}`
    );
  }
}

for (const guide of guides) await publish(guide);
