#!/usr/bin/env node
import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const guideRoot = path.join(repoRoot, "site/guides/aihero-handbook");
const guideBase = "/guides/aihero-handbook/";
const docsHome = `${guideBase}docs/`;
const aboutUrl = `${docsHome}map/about/`;
const SITE = "https://skills123.cc";
let handbookCounts = { articleCount: 210, topicCount: 6 };

const TOPICS = [
  { slug: "map", label: "学习地图" },
  { slug: "articles", label: "深度文章" },
  { slug: "skills", label: "技能库" },
  { slug: "dictionary", label: "AI 编码词典" },
  { slug: "workshops", label: "工作坊" },
];

const ARTICLE_GROUPS = [
  ["basics", "入门概念", [
    "articles/what-is-an-llm", "articles/what-are-llms-used-for", "articles/what-are-tokens",
    "articles/what-are-tools", "articles/what-is-an-agent", "articles/what-is-the-context-window",
    "articles/what-is-an-ai-engineer", "articles/what-is-the-ai-sdk",
    "articles/messages-system-prompts-and-reasoning-tokens", "articles/how-to-choose-an-llm",
    "articles/how-to-improve-your-llm-powered-app", "articles/building-effective-agents",
    "articles/google-agents-whitepaper-review", "articles/the-ai-engineer-mindset",
  ]],
  ["ai-sdk", "Vercel AI SDK", [
    "articles/agents-with-vercel-ai-sdk", "articles/create-embeddings-with-vercel-ai-sdk",
    "articles/describe-images-with-vercel-ai-sdk", "articles/generate-arrays-with-vercel-ai-sdk",
    "articles/generate-enums-with-vercel-ai-sdk", "articles/generate-text-with-vercel-ai-sdk",
    "articles/streaming-in-next-question-suggestions-with-the-ai-sdk",
    "articles/streaming-objects-with-vercel-ai-sdk", "articles/streaming-text-with-vercel-ai-sdk",
    "articles/structured-data-from-pdfs-with-vercel-ai-sdk",
    "articles/structured-outputs-with-vercel-ai-sdk", "articles/swap-ai-models-with-vercel-ai-sdk",
    "articles/system-prompts-with-vercel-ai-sdk", "articles/tool-calls-with-vercel-ai-sdk",
    "articles/use-local-models-with-vercel-ai-sdk", "articles/vercel-ai-sdk",
    "articles/vercel-ai-sdk-messages-array",
  ]],
  ["mcp", "MCP", [
    "articles/anthropics-new-model-context-protocol-in-2-minutes~hc0tx",
    "articles/how-does-the-model-context-protocol-work", "articles/connect-claude-code-to-github",
    "articles/logging-a-huge-mcp-footgun", "articles/mcp-server-from-a-single-typescript-file",
    "articles/publish-your-mcp-server-to-npm", "articles/the-problem-with-mcp-stateful-server",
    "articles/using-mcp-prompts",
  ]],
  ["workflow", "Claude Code 与工作流", [
    "articles/a-complete-guide-to-agents-md", "articles/my-agents-md-file-for-building-plans-you-actually-read",
    "articles/never-run-claude-init", "articles/creating-the-perfect-claude-code-status-line",
    "articles/how-to-kill-the-bloat-in-claude-codes-system-prompt",
    "articles/how-to-use-claude-code-hooks-to-enforce-the-right-cli",
    "articles/this-hook-stops-claude-code-running-dangerous-git-commands",
    "articles/plan-mode-introduction", "articles/getting-started-with-ralph",
    "articles/heres-how-to-stream-claude-code-with-afk-ralph",
    "articles/tips-for-ai-coding-with-ralph-wiggum",
    "articles/why-the-anthropic-ralph-plugin-sucks",
    "articles/real-world-feature-build-with-claude-code",
    "articles/essential-ai-coding-feedback-loops-for-type-script-projects",
    "articles/how-to-make-codebases-ai-agents-love", "articles/tracer-bullets",
    "articles/my-7-phases-of-ai-development",
    "articles/implementing-anthropics-think-tool-in-typescript",
    "articles/securing-your-ai-app-with-guardrails",
  ]],
  ["evals", "评估与提示词", [
    "articles/what-are-evals", "articles/three-types-of-evals",
    "articles/evalite-an-early-preview", "articles/evalite-v1-preview",
    "articles/the-prompt-report",
    "articles/storm-generate-high-quality-articles-based-on-real-research",
  ]],
  ["skill-stories", "技能相关文章", [
    "articles/5-agent-skills-i-use-every-day",
    "articles/burn-through-your-backlog-with-my-triage-skill",
    "articles/learn-anything-with-my-teach-skill",
    "articles/my-grill-me-skill-has-gone-viral",
    "articles/skill-test-driven-development-claude-code",
    "articles/things-people-get-wrong-with-grill-me-and-grill-with-docs",
  ]],
  ["notes", "观点与随笔", [
    "articles/2025-the-year-building-with-gen-ais-gets-boring~d53hd",
    "articles/personal-software-is-insane-in-the-age-of-ai-u2hx2",
    "articles/ways-ai-coding-has-rewired-my-brain",
    "articles/my-claude-code-cohort-a-teaser",
  ]],
];

const SKILL_GROUPS = [
  ["start", "01 开始上手", ["skills/setup-matt-pocock-skills", "skills/ask-matt"]],
  ["main", "02 主流程", [
    "skills/grill-with-docs", "skills/to-spec", "skills/to-tickets",
    "skills/implement", "skills/code-review", "skills/retro",
  ]],
  ["shape", "03 方案成形", ["skills/wayfinder", "skills/prototype", "skills/research"]],
  ["eng", "04 工程维护", [
    "skills/improve-codebase-architecture", "skills/diagnosing-bugs",
    "skills/triage", "skills/wizard", "skills/implement-spec",
  ]],
  ["human", "05 生产力技能", [
    "skills/grill-me", "skills/handoff", "skills/to-questionnaire",
    "skills/teach", "skills/wait-what", "skills/writing-for-agents",
  ]],
  ["ref", "06 参考技能", [
    "skills/pr", "skills/codebase-design", "skills/domain-modeling",
    "skills/grilling", "skills/tdd",
  ]],
  ["log", "近期更新", [
    "skills/changelog-v13-implement-spec-pr-retro-and-glossary-md",
    "skills/changelog-v12-wait-what-writing-for-agents-claude-code-plugin-and-more",
    "skills/changelog-v1-1-wayfinder-to-spec-to-tickets-grilling-improvements",
    "skills/changelog-v1-announcement",
    "skills/changelog-handoff-prototype-review-and-writing",
    "skills/changelog-ubiquitous-language-grill-with-docs",
  ]],
  ["archived", "已归档", ["skills/resolving-merge-conflicts"]],
  ["about", "技能总览", ["skills/catalog"]],
];

const MERGES = [
  {
    keep: "skills/changelog-v13-implement-spec-pr-retro-and-glossary-md",
    retire: ["skills/changelog-changelog-v13-implement-spec-pr-retro-and-glossary-md"],
    heading: "sec-1",
  },
  {
    keep: "skills/changelog-ubiquitous-language-grill-with-docs",
    retire: ["skills/changelog-changelog-ubiquitous-language-grill-with-docs"],
    heading: "sec-1",
  },
  {
    keep: "skills/grill-with-docs",
    retire: ["articles/grill-with-docs"],
    heading: "none",
  },
];

function stamp(bytes, length) {
  return createHash("sha256").update(bytes).digest("hex").slice(0, length);
}

function decode(text) {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isStub(html) {
  return html.includes("data-handbook-redirect=");
}

function isRemoval(html) {
  return html.includes("data-handbook-removed=");
}

async function walkIndexHtml(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walkIndexHtml(full, out);
    else if (entry.name === "index.html") out.push(full);
  }
  return out;
}

function urlFromFile(file) {
  const rel = path.relative(guideRoot, file).split(path.sep).join("/");
  if (rel === "index.html") return guideBase;
  return `${guideBase}${rel.replace(/\/index\.html$/, "/")}`;
}

function fileFromUrl(url) {
  const clean = url.split("#")[0].split("?")[0];
  if (clean === guideBase) return path.join(guideRoot, "index.html");
  return path.join(guideRoot, clean.slice(guideBase.length), "index.html");
}

function docsUrl(oldUrl) {
  if (oldUrl === guideBase) return docsHome;
  return `${docsHome}${oldUrl.slice(guideBase.length)}`;
}

function isSandcastle(url) {
  return url === `${guideBase}sandcastle/` || url.startsWith(`${guideBase}sandcastle/`);
}

function pageTitle(html) {
  const h1 = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1) return decode(h1[1]);
  const title = html.match(/<title>([\s\S]*?)<\/title>/i);
  return decode(title?.[1] || "AI Hero 学习手册").split(" · ")[0];
}

function pageDescription(html) {
  return html.match(/<meta name="description" content="([^"]*)"/i)?.[1] || "";
}

function mainInner(html) {
  const start = html.search(/<main\b/i);
  const openEnd = html.indexOf(">", start) + 1;
  const end = html.toLowerCase().lastIndexOf("</main>");
  let inner = html.slice(openEnd, end);
  inner = inner.replace(/<footer class="site-foot">[\s\S]*?<\/footer>\s*$/i, "");
  return inner.trim();
}

function pathOnly(url) {
  return url.split("#")[0].split("?")[0];
}

function namedTarget(path, heading) {
  return heading && heading !== "none" ? `${path}#${heading}` : path;
}

function mergeIndex() {
  const byOld = new Map();
  const retiredOld = new Set();
  const retiredDocs = new Map();
  for (const merge of MERGES) {
    const keepOld = `${guideBase}${merge.keep}/`;
    const keepDocs = docsUrl(keepOld);
    byOld.set(keepOld, { ...merge, keepOld, keepDocs, retired: false });
    for (const rel of merge.retire) {
      const oldUrl = `${guideBase}${rel}/`;
      const docs = docsUrl(oldUrl);
      byOld.set(oldUrl, { ...merge, keepOld, keepDocs, retired: true });
      retiredOld.add(oldUrl);
      retiredDocs.set(docs, { keepDocs, heading: merge.heading });
    }
  }
  return { byOld, retiredOld, retiredDocs };
}

function rewriteHref(href, redirects) {
  if (!href.startsWith(guideBase)) return href;
  const hashIndex = href.indexOf("#");
  const pathPart = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const queryIndex = pathPart.indexOf("?");
  const clean = queryIndex >= 0 ? pathPart.slice(0, queryIndex) : pathPart;
  const query = queryIndex >= 0 ? pathPart.slice(queryIndex) : "";
  const normalized = clean.endsWith("/") || clean === guideBase ? clean : `${clean}/`;
  const next = redirects[normalized] || redirects[clean];
  if (!next) return href;
  const nextPath = pathOnly(next);
  const nextHash = next.includes("#") ? next.slice(next.indexOf("#")) : hash;
  return `${nextPath}${query}${nextHash}`;
}

function sourceLines(html) {
  return [...html.matchAll(/<p class="tu-src">[\s\S]*?<\/p>/g)].map((match) => match[0]);
}

function mergeSourceLines(body, extras) {
  let next = body;
  for (const extra of extras) {
    for (const line of sourceLines(extra)) {
      const href = line.match(/href="([^"]+)"/)?.[1];
      if (!href || next.includes(href)) continue;
      if (/<p class="tu-src">/.test(next)) {
        next = next.replace(/<p class="tu-src">[\s\S]*?<\/p>/, (first) => `${first}\n${line}`);
      } else {
        next = `${line}\n${next}`;
      }
    }
  }
  return next;
}

function rewriteHtml(html, redirects) {
  return html.replace(/\b(href|src)="([^"]+)"/g, (all, attr, value) => {
    const next = rewriteHref(value, redirects);
    return `${attr}="${next}"`;
  });
}

function dropSandcastleCards(html) {
  return html.replace(/<a class="tu-cat"[\s\S]*?<\/a>/g, (card) => (
    card.includes("Sandcastle") ? "" : card
  ));
}

function ensureHeadingIds(body) {
  let n = 0;
  return body.replace(/<h([23])\b([^>]*)>/gi, (all, depth, attrs) => {
    n += 1;
    if (/\bid="/.test(attrs)) return all;
    return `<h${depth}${attrs} id="sec-${n}">`;
  });
}

function tocHtml(body) {
  const items = [];
  for (const match of body.matchAll(/<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/gi)) {
    const id = match[2].match(/\bid="([^"]+)"/)?.[1];
    if (!id) continue;
    const depth = match[1] === "3" ? ' data-depth="3"' : "";
    items.push(`<li${depth}><a href="#${id}">${escapeHtml(decode(match[3]))}</a></li>`);
  }
  if (!items.length) return "";
  return `<nav class="site-toc" aria-label="本页目录"><p class="xxd-toc__title">本页</p><ul class="xxd-toc" data-spy>${items.join("")}</ul></nav>`;
}

function extractHead(html) {
  return html.slice(0, html.indexOf("</head>") + 7);
}

function extractChromeStart(html) {
  const body = html.indexOf("<body");
  const nav = html.indexOf('<nav class="xxd-sidebar');
  return html.slice(body, nav);
}

function extractSearchTag(html) {
  const start = html.indexOf('<script type="application/json" id="site-search-index"');
  const end = html.indexOf("</script>", start) + 9;
  return html.slice(start, end);
}

function extractInit(html) {
  const start = html.lastIndexOf("<script>");
  const end = html.lastIndexOf("</script>") + 9;
  return html.slice(start, end);
}

function setMeta(head, url, title) {
  let next = head;
  const abs = `${SITE}${url}`;
  if (/rel="canonical"/.test(next)) {
    next = next.replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${abs}"`);
  } else {
    next = next.replace("</head>", `<link rel="canonical" href="${abs}"></head>`);
  }
  next = next.replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${abs}"`);
  if (title) {
    next = next.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
    next = next.replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${escapeHtml(title)}"`);
  }
  return next;
}

function footerHtml() {
  return `<footer class="site-foot"><p>AI Hero 中文翻译版 · 原文来自 <a href="https://www.aihero.dev" target="_blank" rel="noreferrer">aihero.dev</a>，版权归原作者 · 共 ${handbookCounts.articleCount} 篇 · <a href="${aboutUrl}">版权说明</a> · 本站为非商业学习存档</p></footer>`;
}

function linkItem(url, label, currentUrl) {
  const current = url === currentUrl ? ' aria-current="page"' : "";
  return `<a class="xxd-sidebar__item" href="${url}"${current}><span>${escapeHtml(label)}</span></a>`;
}

function sidebarHtml(model, currentUrl) {
  const parts = [];
  const homeCurrent = currentUrl === guideBase || currentUrl === docsHome ? ' aria-current="page"' : "";
  parts.push(
    `<section class="xxd-sidebar__group"><h2 class="xxd-sidebar__label">开始</h2><a class="xxd-sidebar__item" href="${guideBase}"${homeCurrent}><span>首页</span></a></section>`
  );
  for (const topic of model.topics) {
    const open = topic.pages.some((page) => page.url === currentUrl) || topic.overviewUrl === currentUrl;
    const overview = linkItem(topic.overviewUrl, "栏目首页", currentUrl);
    let inner = overview;
    if (topic.groups) {
      for (const group of topic.groups) {
        const groupOpen = group.pages.some((page) => page.url === currentUrl);
        const links = group.pages.map((page) => linkItem(page.url, page.label, currentUrl)).join("");
        inner += `<details class="site-nav__fold site-nav__subgroup" id="site-nav-${topic.slug}-${group.id}"${groupOpen ? " open" : ""}><summary class="xxd-sidebar__item site-nav__sub"><span>${escapeHtml(group.label)}</span><i data-xxd-icon="ChevronRight" data-size="14"></i></summary><div class="xxd-sidebar__sub">${links}</div></details>`;
      }
    } else {
      inner += topic.pages.map((page) => linkItem(page.url, page.label, currentUrl)).join("");
    }
    parts.push(
      `<section class="xxd-sidebar__group"><details class="site-nav__fold site-nav__topic" id="site-nav-${topic.slug}"${open ? " open" : ""}><summary class="xxd-sidebar__item site-nav__sub"><span>${escapeHtml(topic.label)}</span><i data-xxd-icon="ChevronRight" data-size="14"></i></summary><div class="xxd-sidebar__sub">${inner}</div></details></section>`
    );
  }
  const siteOpen = currentUrl === aboutUrl || currentUrl.endsWith("/map/learn/") || currentUrl.endsWith("/map/ai-coding-dictionary/");
  const siteLinks = [
    [`${docsHome}map/learn/`, "学习地图（原文）"],
    [`${docsHome}map/ai-coding-dictionary/`, "词典总目录"],
    [aboutUrl, "关于与版权说明"],
  ].map(([url, label]) => linkItem(url, label, currentUrl)).join("");
  parts.push(
    `<section class="xxd-sidebar__group"><h2 class="xxd-sidebar__label">站点资料</h2><details class="site-nav__fold" id="site-nav-site"${siteOpen ? " open" : ""}><summary class="xxd-sidebar__item site-nav__sub"><span>关于与资料</span><i data-xxd-icon="ChevronRight" data-size="14"></i></summary><div class="xxd-sidebar__sub">${siteLinks}</div></details></section>`
  );
  return `<nav class="xxd-sidebar site-nav" id="site-nav" aria-label="网站目录"><div class="xxd-sidebar__body">${parts.join("")}</div></nav>`;
}

function docsPage({ head, chromeStart, body, currentUrl, model, searchTag, initScript }) {
  const toc = tocHtml(body);
  return `${head}<body class="xxd-page">${chromeStart}${sidebarHtml(model, currentUrl)}<main id="main" class="site-main">${body}${footerHtml()}</main>${toc}</div><div class="site-nav-scrim" id="site-nav-scrim"></div>${searchTag}${initScript}</body></html>`;
}

function stubPage({ head, chromeStart, url, target, model, searchTag, initScript, removed, heading }) {
  const named = namedTarget(pathOnly(target), heading);
  const title = removed ? "这个模块已从手册移除" : "这篇内容已搬到新地址";
  const headingLine = heading && heading !== "none"
    ? `<p>标题 <code>${escapeHtml(heading)}</code></p>`
    : heading === "none"
      ? `<p>标题 <code>none</code></p>`
      : "";
  const body = removed
    ? `<article class="tu-doc ah-stub"><h1>${title}</h1><p>旧地址 <code>${escapeHtml(url)}</code> 属于 Sandcastle 文档。</p><p>这个模块已从手册移除。</p><p>新地址 <code>${escapeHtml(named)}</code></p><p><a href="${named}">回到手册首页</a> · <a href="/">返回 Skills123</a></p></article>`
    : `<article class="tu-doc ah-stub"><h1>${title}</h1><p>旧地址 <code>${escapeHtml(url)}</code> 现在指向新文档树。</p><p>新地址 <code>${escapeHtml(named)}</code></p>${headingLine}<p><a href="${named}">打开新地址</a> · <a href="/">返回 Skills123</a></p></article>`;
  const flag = removed ? ` data-handbook-removed="${named}"` : ` data-handbook-redirect="${named}"`;
  return `${head}<body class="xxd-page"${flag}>${chromeStart}${sidebarHtml(model, pathOnly(named))}<main id="main" class="site-main">${body}${footerHtml()}</main></div><div class="site-nav-scrim" id="site-nav-scrim"></div>${searchTag}${initScript}</body></html>`;
}

function rewriteSearchTag(tag, redirects) {
  const start = tag.indexOf(">") + 1;
  const end = tag.lastIndexOf("</script>");
  const json = JSON.parse(tag.slice(start, end));
  const next = [];
  for (const item of json) {
    if (typeof item.href === "string" && isSandcastle(item.href.split("#")[0])) continue;
    next.push({ ...item, href: rewriteHref(item.href, redirects) });
  }
  const attrs = tag.slice(0, start);
  return `${attrs}${JSON.stringify(next)}</script>`;
}

function jsonForHtml(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function proseText(html) {
  return decode(mainInner(html).replace(/<script[\s\S]*?<\/script>/gi, " "));
}

function topicHint(url) {
  if (url === guideBase || url === docsHome) return "AI Hero 学习手册";
  const slug = url.slice(docsHome.length).replace(/\/$/, "").split("/")[0];
  return TOPICS.find((topic) => topic.slug === slug)?.label || "AI Hero 学习手册";
}

async function loadInventory() {
  const { stdout } = await execFileAsync(
    process.execPath,
    ["scripts/inventory-aihero-handbook.mjs"],
    { cwd: repoRoot, encoding: "utf8", maxBuffer: 10 * 1024 * 1024 }
  );
  const topicCount = Number(stdout.split("\n").find((line) => line.startsWith("topicCount\t"))?.split("\t")[1]);
  const articleCount = Number(stdout.split("\n").find((line) => line.startsWith("articleHrefCount\t"))?.split("\t")[1]);
  return { articleCount, topicCount };
}

async function buildSearchIndexes() {
  const pages = [];
  const sections = [];
  const files = (await walkIndexHtml(guideRoot)).sort();
  for (const file of files) {
    const html = await readFile(file, "utf8");
    if (isStub(html) || isRemoval(html)) continue;
    const url = urlFromFile(file);
    if (url !== guideBase && !url.startsWith(docsHome)) continue;
    const label = pageTitle(html);
    const hint = topicHint(url);
    const description = pageDescription(html);
    const prose = proseText(html);
    pages.push({
      label,
      hint,
      keywords: [label, description].filter(Boolean).join(" ").slice(0, 120),
      href: url,
    });
    sections.push({
      label,
      hint: `${hint} · 全文`,
      keywords: [label, description, prose].filter(Boolean).join(" ").slice(0, 700),
      href: url,
    });
  }
  return { pages, sections };
}

function stampHandbookCounts(html, counts) {
  return html
    .replaceAll(/搜索 \d+ 篇/g, `搜索 ${counts.articleCount} 篇`)
    .replaceAll(/共 \d+ 篇/g, `共 ${counts.articleCount} 篇`)
    .replaceAll(/aihero\.dev · \d+ 篇/g, `aihero.dev · ${counts.articleCount} 篇`);
}

async function writeSiteCounts(counts) {
  const guidesPath = path.join(repoRoot, "site/assets/data/guides.json");
  const guides = JSON.parse(await readFile(guidesPath, "utf8"));
  const guide = guides.find((item) => item.id === "aihero-handbook");
  if (!guide) throw new Error("guides.json is missing aihero-handbook");
  guide.articleCount = counts.articleCount;
  guide.topicCount = counts.topicCount;
  await writeFile(guidesPath, `${JSON.stringify(guides, null, 2)}\n`);

  const homePath = path.join(repoRoot, "site/index.html");
  const home = await readFile(homePath, "utf8");
  const next = home.replace(
    /(<a class="topic-guide-row" href="\/guides\/aihero-handbook\/">[\s\S]*?<span class="package-metrics">)[^<]+<br>[^<]+(<\/span>)/,
    `$1${counts.articleCount} 篇文章<br>${counts.topicCount} 个主题$2`
  );
  if (next === home && !home.includes(`${counts.articleCount} 篇文章`)) {
    throw new Error("Skills123 home topic row was not updated");
  }
  await writeFile(homePath, next);
}

async function rebuildSearchAndCounts() {
  handbookCounts = await loadInventory();
  const { pages, sections } = await buildSearchIndexes();
  await writeFile(path.join(guideRoot, "search-sections.json"), `${JSON.stringify(sections)}\n`);
  const sectionStamp = stamp(await readFile(path.join(guideRoot, "search-sections.json")), 16);
  const files = [];
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (entry.name.endsWith(".html")) files.push(full);
    }
  }
  await walk(guideRoot);
  for (const file of files) {
    let html = await readFile(file, "utf8");
    const tag = html.includes('id="site-search-index"') ? extractSearchTag(html) : "";
    if (tag) {
      const start = tag.indexOf(">") + 1;
      const nextTag = `${tag.slice(0, start)}${jsonForHtml(pages)}</script>`
        .replace(/search-sections\.json\?v=[A-Za-z0-9]+/, `search-sections.json?v=${sectionStamp}`);
      html = html.replace(tag, nextTag);
    }
    html = stampHandbookCounts(html, handbookCounts);
    await writeFile(file, html);
  }
  await writeSiteCounts(handbookCounts);
  await stampAssets(files);
  console.log(`rebuilt search for ${pages.length} pages and ${sections.length} sections; articleCount ${handbookCounts.articleCount}; topicCount ${handbookCounts.topicCount}`);
}

async function loadSources() {
  const files = (await walkIndexHtml(guideRoot)).sort();
  const sources = new Map();
  for (const file of files) {
    const url = urlFromFile(file);
    if (url.startsWith(docsHome)) continue;
    const html = await readFile(file, "utf8");
    if (isRemoval(html) || isSandcastle(url)) continue;
    if (isStub(html)) {
      const target = html.match(/data-handbook-redirect="([^"]+)"/)?.[1];
      if (!target || pathOnly(target) === guideBase) continue;
      sources.set(url, await readFile(fileFromUrl(target), "utf8"));
      continue;
    }
    sources.set(url, html);
  }
  if (!sources.has(guideBase)) {
    const home = await readFile(path.join(guideRoot, "index.html"), "utf8");
    if (!isStub(home)) sources.set(guideBase, home);
    else sources.set(guideBase, await readFile(fileFromUrl(docsHome), "utf8"));
  }
  return sources;
}

function buildModel(sources, redirects) {
  const topics = TOPICS.map((topic) => {
    const overviewUrl = `${docsHome}${topic.slug}/`;
    const pages = [];
    for (const [oldUrl, html] of sources) {
      if (!oldUrl.startsWith(`${guideBase}${topic.slug}/`)) continue;
      if (oldUrl === `${guideBase}${topic.slug}/`) continue;
      pages.push({ url: redirects[oldUrl], label: pageTitle(html), oldUrl });
    }
    pages.sort((a, b) => a.url.localeCompare(b.url));
    const groups = topic.slug === "articles" || topic.slug === "skills"
      ? (topic.slug === "articles" ? ARTICLE_GROUPS : SKILL_GROUPS).map(([id, label, members]) => ({
          id,
          label,
          pages: members
            .map((rel) => pages.find((page) => page.oldUrl === `${guideBase}${rel}/`))
            .filter(Boolean),
        }))
      : null;
    return { ...topic, overviewUrl, pages, groups };
  });
  return { topics };
}

async function writePage(url, html) {
  const file = fileFromUrl(url);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}

async function stampAssets(htmlFiles) {
  const cssPath = path.join(guideRoot, "site-aihero.css");
  const cssStamp = stamp(await readFile(cssPath), 10);
  const sectionPath = path.join(guideRoot, "search-sections.json");
  const sectionStamp = stamp(await readFile(sectionPath), 16);
  for (const file of htmlFiles) {
    let html = await readFile(file, "utf8");
    html = html.replace(/site-aihero\.css\?v=[A-Za-z0-9]+/g, `site-aihero.css?v=${cssStamp}`);
    html = html.replace(/search-sections\.json\?v=[A-Za-z0-9]+/g, `search-sections.json?v=${sectionStamp}`);
    await writeFile(file, html);
  }
}

async function rebuildSearch(redirects) {
  const sections = JSON.parse(await readFile(path.join(guideRoot, "search-sections.json"), "utf8"));
  const next = [];
  for (const item of sections) {
    const href = rewriteHref(item.href, redirects);
    const pathname = href.split("#")[0];
    if (isSandcastle(item.href.split("#")[0]) || pathname === guideBase && item.href.includes("/sandcastle/")) continue;
    if (href.includes("/sandcastle/")) continue;
    next.push({ ...item, href });
  }
  await writeFile(path.join(guideRoot, "search-sections.json"), `${JSON.stringify(next)}\n`);
}

if (process.argv.includes("--rebuild-search")) {
  await rebuildSearchAndCounts();
  process.exit(0);
}

handbookCounts = await loadInventory();

const sources = await loadSources();
const merges = mergeIndex();
const redirects = {};
const rewriteMap = {};
for (const url of sources.keys()) {
  if (url === guideBase) continue;
  const merge = merges.byOld.get(url);
  redirects[url] = merge ? merge.keepDocs : docsUrl(url);
  rewriteMap[url] = redirects[url];
}
for (const [docs, target] of merges.retiredDocs) {
  rewriteMap[docs] = target.keepDocs;
}
const mergeExtras = new Map();
for (const merge of MERGES) {
  const extras = [];
  for (const rel of merge.retire) {
    const docs = `${docsHome}${rel}/`;
    const html = await readFile(fileFromUrl(docs), "utf8").catch(() => "");
    if (html && !isStub(html) && !isRemoval(html)) extras.push(html);
  }
  mergeExtras.set(`${guideBase}${merge.keep}/`, extras);
}
const sandcastleUrls = [];
for (const file of await walkIndexHtml(guideRoot)) {
  const url = urlFromFile(file);
  if (isSandcastle(url)) {
    redirects[url] = guideBase;
    rewriteMap[url] = guideBase;
    sandcastleUrls.push(url);
  }
}

const model = buildModel(sources, redirects);
const template = sources.get(guideBase) || sources.values().next().value;
const searchTag = rewriteSearchTag(extractSearchTag(template), rewriteMap);
const initScript = extractInit(template);
const chromeStart = extractChromeStart(template);

for (const [oldUrl, html] of sources) {
  if (merges.retiredOld.has(oldUrl)) continue;
  const target = oldUrl === guideBase ? docsHome : redirects[oldUrl];
  let body = rewriteHtml(dropSandcastleCards(mainInner(html)), rewriteMap);
  body = mergeSourceLines(body, mergeExtras.get(oldUrl) || []);
  body = ensureHeadingIds(body);
  const head = setMeta(extractHead(html), target);
  const page = docsPage({
    head,
    chromeStart,
    body,
    currentUrl: target,
    model,
    searchTag,
    initScript,
  });
  await writePage(target, page);
  if (oldUrl === guideBase) {
    const homeHead = setMeta(extractHead(html), guideBase);
    await writePage(guideBase, docsPage({
      head: homeHead,
      chromeStart,
      body,
      currentUrl: guideBase,
      model,
      searchTag,
      initScript,
    }));
  }
}

for (const [oldUrl, target] of Object.entries(redirects)) {
  if (oldUrl === guideBase) continue;
  const sourceHtml = sources.get(oldUrl) || template;
  const merge = merges.byOld.get(oldUrl);
  const named = namedTarget(pathOnly(target), merge?.heading);
  let head = setMeta(extractHead(sourceHtml), oldUrl, isSandcastle(oldUrl) ? "这个模块已从手册移除 · AI Hero 学习手册 · Skills123" : "页面已移动 · AI Hero 学习手册 · Skills123");
  if (!head.includes("http-equiv=\"refresh\"")) {
    head = head.replace("</head>", `<meta http-equiv="refresh" content="8;url=${named}"></head>`);
  } else {
    head = head.replace(/<meta http-equiv="refresh" content="[^"]*"/, `<meta http-equiv="refresh" content="8;url=${named}"`);
  }
  await writePage(oldUrl, stubPage({
    head,
    chromeStart,
    url: oldUrl,
    target,
    model,
    searchTag,
    initScript,
    removed: isSandcastle(oldUrl),
    heading: merge?.heading,
  }));
}

for (const [docs, target] of merges.retiredDocs) {
  const sourceHtml = await readFile(fileFromUrl(docs), "utf8").catch(() => template);
  const named = namedTarget(target.keepDocs, target.heading);
  let head = setMeta(extractHead(sourceHtml || template), docs, "页面已移动 · AI Hero 学习手册 · Skills123");
  if (!head.includes("http-equiv=\"refresh\"")) {
    head = head.replace("</head>", `<meta http-equiv="refresh" content="8;url=${named}"></head>`);
  } else {
    head = head.replace(/<meta http-equiv="refresh" content="[^"]*"/, `<meta http-equiv="refresh" content="8;url=${named}"`);
  }
  await writePage(docs, stubPage({
    head,
    chromeStart,
    url: docs,
    target: target.keepDocs,
    model,
    searchTag,
    initScript,
    removed: false,
    heading: target.heading,
  }));
}

await writeFile(path.join(guideRoot, "redirects.json"), `${JSON.stringify(redirects, null, 2)}\n`);
await rebuildSearch(rewriteMap);

const notFound = path.join(guideRoot, "404.html");
let missing = await readFile(notFound, "utf8");
missing = rewriteHtml(missing, rewriteMap);
await writeFile(notFound, missing);

await rebuildSearchAndCounts();

console.log(`generated ${Object.keys(redirects).length} redirects, ${sandcastleUrls.length} sandcastle removals`);
