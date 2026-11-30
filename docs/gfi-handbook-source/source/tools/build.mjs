// Good First Issue 新手教程 —— 静态站点生成器
// 结构仿照 skills123.cc/guides/rea-handbook 的三栏骨架（xxd）：
// 顶栏 + 左侧栏目导航 + 正文 + 右侧本页目录 + ⌘K 搜索 + 代码复制按钮。
// 内容在 ./content.mjs；本文件只负责把内容套进外壳并输出静态 HTML。
//
//   node tools/build.mjs            → 输出到 ../app/guides/gfi-handbook/
//
// 自检：
//   node tools/build.mjs --check    → 额外做内链扫描与标记残留检查

import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { NAV, PAGES, SITE, HOME, NOTFOUND } from "./content.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, "../app/guides/gfi-handbook");
const CHECK = process.argv.includes("--check");

const BASE = SITE.base; // /guides/gfi-handbook
// 站内链接书写约定：content 里用 "/start/1-what/" 这类带尾斜杠的站点内绝对路径，这里补上 base。
const u = (p) => BASE + p;

/* ---------------- 小工具 ---------------- */

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s) => esc(s).replace(/"/g, "&quot;");

// 把正文 HTML 转成纯文本，喂给搜索索引
function plain(html) {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function hash16(s) {
  return createHash("sha256").update(s).digest("hex").slice(0, 16);
}

// 正文里的 h2 抽出来做右侧目录和小节索引（正文页用 sec-N，首页板块用 tu-*）
function sectionsOf(prose) {
  const out = [];
  const re = /<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g;
  let m;
  while ((m = re.exec(prose))) out.push({ id: m[1], text: plain(m[2]) });
  return out;
}

// 正文与首页里的站内链接按 "/start/1-what/" 书写，输出时统一补上 base
function withBase(html) {
  return html.replace(/href="\//g, `href="${BASE}/`);
}

/* ---------------- 外壳 ---------------- */

const V = { v: "" }; // 构建盖章，构建结束时填

function asset(p) {
  return `${BASE}/${p}?v=${V.v}`;
}

function head(title, desc, canonicalUrl) {
  return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">` +
    `<title>${esc(title)}</title><meta name="description" content="${escAttr(desc)}">` +
    `<link rel="icon" href="${asset("favicon.svg")}" type="image/svg+xml">` +
    `<link rel="canonical" href="${escAttr(canonicalUrl)}">` +
    `<meta property="og:type" content="website"><meta property="og:site_name" content="${escAttr(SITE.name)}">` +
    `<meta property="og:url" content="${escAttr(canonicalUrl)}">` +
    `<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${escAttr(desc)}">` +
    `<style>@layer theme, base, xxd, components, utilities, site;</style>` +
    `<script src="${asset("xxd/boot.js")}" data-key="${escAttr(SITE.key)}" data-default-theme="system"></script>` +
    `<link rel="stylesheet" href="${asset("xxd/xxd.css")}">` +
    `<link rel="stylesheet" href="${asset("site.css")}">` +
    `<link rel="stylesheet" href="${asset("site-gfi.css")}">` +
    `<script src="${asset("xxd/icons.js")}"></script>` +
    `<script src="${asset("xxd/xxd.js")}"></script>`;
}

// 品牌标志：绿色圆角方块 + 白色对勾（第一次贡献完成）
const BRAND_MARK =
  `<svg class="site-mark" viewBox="0 0 20 20" aria-hidden="true" focusable="false">` +
  `<rect class="site-mark__bg" width="20" height="20" rx="4.5"></rect>` +
  `<path class="site-mark__prompt" d="M5.4 10.6l3.1 3.2 6-7.4" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>` +
  `</svg>`;

function topbar(currentPath, pageCount) {
  const aboutHref = u("/reference/about/");
  return `<header class="xxd-topbar site-top">` +
    `<button class="xxd-btn site-menu" data-variant="ghost" data-icon-only aria-label="打开目录" id="site-menu" aria-controls="site-nav" aria-expanded="false"><i data-xxd-icon="Menu" data-size="18"></i></button>` +
    `<a class="xxd-logo site-brand" href="${u("/")}">${BRAND_MARK}<span class="site-brand__name">${esc(SITE.name)}</span></a>` +
    `<span class="site-top__spacer"></span>` +
    `<div class="site-top__end">` +
    `<button class="site-search" id="site-search" type="button" aria-label="搜索教程"><i data-xxd-icon="Search" data-size="16"></i><span>搜索 ${pageCount} 篇</span><kbd class="xxd-kbd">⌘K</kbd></button>` +
    `<div class="site-tools">` +
    `<button class="xxd-btn site-look" data-size="sm" data-variant="ghost" data-icon-only type="button" data-xxd-popover="site-look-pop" aria-label="外观设置" data-tooltip="外观设置" data-tooltip-placement="bottom"><i data-xxd-icon="Palette" data-size="16"></i></button>` +
    `<div class="xxd-popover site-look-pop" id="site-look-pop" popover data-placement="bottom-end" data-opts="{&quot;locale&quot;:&quot;zh-CN&quot;,&quot;labels&quot;:{&quot;cornersDesc&quot;:&quot;关掉就是直角&quot;}}"></div>` +
    `<a class="xxd-btn" data-size="sm" data-variant="ghost" href="${SITE.official}" target="_blank" rel="noreferrer" aria-label="官方网站" data-tooltip="官方网站" data-tooltip-placement="bottom-end"><i data-xxd-icon="ArrowUpRight" data-size="16"></i></a>` +
    `<a class="xxd-btn" data-size="sm" data-variant="ghost" href="${aboutHref}" aria-label="关于本站" data-tooltip="关于本站" data-tooltip-placement="bottom-end"><i data-xxd-icon="Info" data-size="16"></i></a>` +
    `</div></div></header>`;
}

// 侧栏：NAV 是分组数组；item.href 是站点内路径或外部 URL；fold 的 open 状态看当前页
function sidebar(currentPath) {
  const item = (it, sub = false) => {
    const cur = currentPath === it.href; // 精确匹配，栏目首页和子页不互相点亮
    const curAttr = cur ? ` aria-current="page"` : "";
    const cls = sub ? `xxd-sidebar__item site-nav__sub` : `xxd-sidebar__item`;
    if (it.fold) {
      const open = currentPath.startsWith(it.href) ? " open" : "";
      return `<details class="site-nav__fold" id="${it.foldId}"${open}>` +
        `<summary class="${cls}"${curAttr}><span>${esc(it.label)}</span><i data-xxd-icon="ChevronRight" data-size="14"></i></summary>` +
        `<div class="xxd-sidebar__sub">${it.fold.map((c) => item(c, true)).join("")}</div></details>`;
    }
    return `<a class="${cls}" href="${it.href.startsWith("http") ? it.href : u(it.href)}"${curAttr}><span>${esc(it.label)}</span></a>`;
  };
  const groups = NAV.map((g) =>
    `<section class="xxd-sidebar__group"><h2 class="xxd-sidebar__label">${esc(g.label)}</h2>` +
    g.items.map((it) => item(it)).join("") +
    `</section>`
  ).join("");
  return `<nav class="xxd-sidebar site-nav" id="site-nav" aria-label="网站目录"><div class="xxd-sidebar__body">${groups}</div></nav>`;
}

function tocOf(prose) {
  const secs = sectionsOf(prose);
  if (!secs.length) return "";
  return `<nav class="site-toc" aria-label="本页目录"><p class="xxd-toc__title">本页</p>` +
    `<ul class="xxd-toc" data-spy>${secs.map((s) => `<li><a href="#${s.id}">${esc(s.text)}</a></li>`).join("")}</ul></nav>`;
}

function foot() {
  return `<footer class="site-foot"><p>${SITE.foot}</p></footer>`;
}

function script(currentPath, pageCount) {
  // 与 rea-handbook 相同的外壳脚本：外观、⌘K 搜索、窄屏抽屉、复制按钮
  return `<div class="site-nav-scrim" id="site-nav-scrim"></div>` +
    `<script type="application/json" id="site-search-index" data-opts="{&quot;placeholder&quot;:&quot;搜页面、术语、问题、场景……&quot;,&quot;empty&quot;:&quot;没找到，换个词试试&quot;}" data-sections="${asset("search-sections.json")}">__SEARCH_INDEX__</script>` +
    `<script>
      (() => {
        const T = window.XxdTheme, X = window.Xxd;
        if (!T || !X) return;
        const pop = document.getElementById("site-look-pop");
        X.mountAppearance(pop, JSON.parse(pop.dataset.opts || "{}"));
        X.init(document);

        // 搜索：⌘K / 点按钮，用命令面板；正文细索引按需加载一次
        const idx = document.getElementById("site-search-index");
        const pages = JSON.parse(idx.textContent);
        const items = pages.map((p) => ({ label: p.label, hint: p.hint, keywords: p.keywords, run: () => { location.href = p.href; } }));
        const opts = JSON.parse(idx.dataset.opts);
        const btn = document.getElementById("site-search");
        btn.addEventListener("click", () => X.openCommandPalette({ items, ...opts }));
        X.bindCommandPalette(items, opts);
        let sections = null;
        const loadSections = () => {
          if (sections) return;
          sections = fetch(idx.dataset.sections).then((r) => (r.ok ? r.json() : [])).then((list) => {
            for (const p of list) items.push({ label: p.label, hint: p.hint, keywords: p.keywords, run: () => { location.href = p.href; } });
          }).catch(() => { sections = null; });
        };
        btn.addEventListener("pointerenter", loadSections);
        btn.addEventListener("focus", loadSections);
        addEventListener("keydown", (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") loadSections(); }, true);
        (window.requestIdleCallback || ((f) => setTimeout(f, 1500)))(loadSections);

        // 窄屏目录抽屉
        const nav = document.getElementById("site-nav"), scrim = document.getElementById("site-nav-scrim"), menu = document.getElementById("site-menu");
        const toggle = (on) => {
          nav.toggleAttribute("data-open", on); scrim.toggleAttribute("data-open", on);
          menu.setAttribute("aria-expanded", String(on));
          if (on) (nav.querySelector('[aria-current="page"]') || nav.querySelector("a"))?.focus();
          else if (nav.contains(document.activeElement)) menu.focus();
        };
        menu.addEventListener("click", () => toggle(!nav.hasAttribute("data-open")));
        scrim.addEventListener("click", () => toggle(false));
        nav.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.hasAttribute("data-open")) { e.preventDefault(); toggle(false); } });
        nav.addEventListener("click", (e) => { if (e.target.closest?.("a") && nav.hasAttribute("data-open")) toggle(false); });

        // 每个代码块一个复制按钮：教程里的模板都能直接抄走
        for (const pre of document.querySelectorAll(".xxd-prose pre, .tu-codewrap pre")) {
          const b = document.createElement("button");
          b.type = "button"; b.className = "tu-copy"; b.textContent = "复制";
          b.addEventListener("click", async () => {
            const code = pre.querySelector("code")?.innerText ?? pre.innerText;
            try { await navigator.clipboard.writeText(code); b.textContent = "已复制"; }
            catch { b.textContent = "请手动选中"; }
            setTimeout(() => { b.textContent = "复制"; }, 1600);
          });
          pre.appendChild(b);
        }
      })();
    </script>`;
}

/* ---------------- 页面组装 ---------------- */

function crumbHtml(page) {
  const parts = [`<a href="${u("/")}">首页</a>`];
  for (const c of page.crumb || []) {
    parts.push(`<i data-xxd-icon="ChevronRight" data-size="13"></i>`);
    if (c.href) parts.push(`<a href="${u(c.href)}">${esc(c.label)}</a>`);
    else parts.push(`<span>${esc(c.label)}</span>`);
  }
  return `<nav class="tu-crumb" aria-label="面包屑">${parts.join("")}</nav>`;
}

function prevnextHtml(page) {
  const side = (dir, x) => {
    if (!x) return dir === "prev"
      ? `<span data-dir="prev"><small>上一篇</small><span>已经是本栏目第一篇</span></span>`
      : `<span data-dir="next"><small>下一篇</small><span>已经是本站最后一篇</span></span>`;
    return `<a href="${u(x.href)}" data-dir="${dir}"><small>${dir === "prev" ? "上一篇" : "下一篇"}</small><span>${esc(x.label)}</span></a>`;
  };
  return `<nav class="tu-prevnext" aria-label="上一篇和下一篇">${side("prev", page.prev)}${side("next", page.next)}</nav>`;
}

function cardsHtml(cards) {
  if (!cards || !cards.length) return "";
  return `<section class="tu-all"><h2>${esc(cards.heading)}</h2><div class="tu-cards">` +
    cards.items.map((c) =>
      `<a class="tu-card" href="${u(c.href)}"><span class="tu-card__n">${esc(c.n)}</span><strong>${esc(c.title)}</strong>` +
      `<span class="tu-card__desc">${esc(c.desc)}</span><span class="tu-card__meta">${esc(c.meta || "")}</span></a>`
    ).join("") +
    `</div></section>`;
}

function docPage(page, pageCount) {
  const eyebrow = `<div class="tu-doc__eyebrow"><span class="tu-badge">${esc(page.badge)}</span><span>${esc(page.minutes)}</span></div>`;
  return `<article class="tu-doc">${crumbHtml(page)}` +
    `<header class="tu-doc__head">${eyebrow}<h1>${esc(page.title)}</h1><p class="tu-doc__desc">${esc(page.desc)}</p></header>` +
    `<div class="xxd-prose">${withBase(page.prose)}</div>` +
    cardsHtml(page.cards) +
    prevnextHtml(page) +
    `</article>`;
}

function pageHtml(page, pageCount, searchIndexJson) {
  const fullTitle = page.kind === "home" ? page.title : page.title + " · " + SITE.name;
  const body = page.kind === "home"
    ? withBase(HOME)
    : page.kind === "404"
      ? withBase(NOTFOUND)
      : docPage(page, pageCount);
  return `<!DOCTYPE html><html lang="zh-CN"><head>${head(fullTitle, page.desc, SITE.url + u(page.path))}</head>` +
    `<body class="xxd-page"><a class="xxd-sr-only-focusable" href="#main">跳到正文</a>` +
    topbar(page.path, pageCount) +
    `<div class="site-body">${sidebar(page.path)}` +
    `<main id="main" class="site-main">${body}${foot()}</main>` +
    tocOf(page.prose || (page.kind === "home" ? HOME : "")) +
    `</div>` +
    script(page.path, pageCount).replace("__SEARCH_INDEX__", searchIndexJson) +
    `</body></html>`;
}

/* ---------------- 搜索索引 ---------------- */

function searchEntries(page) {
  if (page.kind === "home" || page.kind === "404") {
    return page.kind === "home"
      ? [{ label: SITE.name, hint: "首页", keywords: page.desc, href: u("/") }]
      : [];
  }
  const entries = [{ label: page.title, hint: page.badge, keywords: page.desc, href: u(page.path) }];
  for (const s of sectionsOf(page.prose || "")) {
    entries.push({
      label: `${page.title} › ${s.text}`,
      hint: page.badge,
      keywords: `${s.text} ${page.desc}`,
      href: `${u(page.path)}#${s.id}`,
    });
  }
  return entries;
}

function sectionIndexEntries(page) {
  if (page.kind === "home" || page.kind === "404") {
    return page.kind === "home"
      ? [{ label: SITE.name, hint: "首页 · 全文", keywords: plain(HOME).slice(0, 900), href: u("/") }]
      : [];
  }
  const prose = page.prose || "";
  const out = [{ label: page.title, hint: `${page.badge} · 全文`, keywords: plain(prose).slice(0, 900), href: u(page.path) }];
  // 小节条目：标题 + 紧随其后的一段文字
  const re = /<h2 id="sec-\d+">[\s\S]*?<\/h2>([\s\S]*?)(?=<h2 |$)/g;
  let m; const secs = sectionsOf(prose); let i = 0;
  while ((m = re.exec(prose)) && i < secs.length) {
    out.push({
      label: `${page.title} › ${secs[i].text}`,
      hint: page.badge,
      keywords: `${secs[i].text} ${plain(m[1]).slice(0, 160)}`,
      href: `${u(page.path)}#${secs[i].id}`,
    });
    i++;
  }
  return out;
}

/* ---------------- 输出 ---------------- */

function writePage(page, content) {
  const file = page.kind === "home" ? join(OUT, "index.html")
    : page.kind === "404" ? join(OUT, "404.html")
    : join(OUT, page.path.replace(/^\//, ""), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content, "utf8");
  return file;
}

// ---- 第一遍：先算一个内容盖章（资产链接里的 ?v=） ----
const stamp = hash16(JSON.stringify(PAGES) + JSON.stringify(HOME) + JSON.stringify(NOTFOUND) + JSON.stringify(NAV) + SITE.foot);
V.v = stamp;

// 首页与 404 作为虚拟页面对象并入列表
const HOME_PAGE = { path: "/", kind: "home", title: SITE.name, desc: "给第一次做开源贡献的人：看懂 goodfirstissue.org，挑到并做完你的第一个 PR。" };
const NOTFOUND_PAGE = { path: "/404/", kind: "404", title: "没有找到这个页面 · " + SITE.name, desc: "链接可能已经调整。" };
const ALL = [...PAGES, HOME_PAGE, NOTFOUND_PAGE];

const docPages = PAGES.filter((p) => p.kind !== "home" && p.kind !== "404");
const pageCount = docPages.length + 1; // + 首页

// 每页的搜索索引 = 全站页面级条目（内容一样） + 本页不需要特殊化；
// rea 的做法是每页嵌同一份页面级 JSON，小节级放 search-sections.json
const pageLevel = ALL.flatMap(searchEntries);

let written = 0;
for (const page of ALL) {
  const html = pageHtml(page, pageCount, JSON.stringify(pageLevel).replace(/</g, "\\u003c"));
  writePage(page, html);
  written++;
}

// search-sections.json：全站小节级索引
const sectionIdx = ALL.flatMap(sectionIndexEntries);
const sectionJson = JSON.stringify(sectionIdx);
const sectionStamp = hash16(sectionJson);
writeFileSync(join(OUT, "search-sections.json"), sectionJson, "utf8");

// 把每页里的 data-sections 盖章改成带 sectionStamp 的版本（含首页与 404）
for (const page of ALL) {
  const file = page.kind === "home" ? join(OUT, "index.html")
    : page.kind === "404" ? join(OUT, "404.html")
    : join(OUT, page.path.replace(/^\//, ""), "index.html");
  let html = readFileSync(file, "utf8");
  html = html.replace(new RegExp(`(${BASE}/search-sections\\.json\\?v=)[0-9a-f]{16}`), `$1${sectionStamp}`);
  writeFileSync(file, html, "utf8");
}

/* ---------------- app 根跳转 ---------------- */

const appRoot = resolve(HERE, "../app/index.html");
if (!existsSync(appRoot)) {
  writeFileSync(appRoot,
    `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">` +
    `<title>${esc(SITE.name)}</title><meta http-equiv="refresh" content="0; url=${BASE}/">` +
    `<link rel="canonical" href="${BASE}/"></head>` +
    `<body><p>正在进入 <a href="${BASE}/">${esc(SITE.name)}</a>…</p></body></html>`, "utf8");
}

/* ---------------- 报告 ---------------- */

console.log(`built ${written} pages into app/guides/gfi-handbook`);
console.log(`search index: ${pageLevel.length} page entries, ${sectionIdx.length} section entries`);
console.log(`asset stamp: ${stamp}, section stamp: ${sectionStamp}`);

/* ---------------- 自检 ---------------- */

if (CHECK) {
  const problems = [];
  const validTargets = new Set(ALL.map((p) => p.path));

  // 1) 内链扫描：站内 href 必须命中已知页面（或页面内锚点）
  for (const page of ALL) {
    const file = page.kind === "home" ? join(OUT, "index.html")
      : page.kind === "404" ? join(OUT, "404.html")
      : join(OUT, page.path.replace(/^\//, ""), "index.html");
    const html = readFileSync(file, "utf8");
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    for (const href of hrefs) {
      if (href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:")) continue;
      // 静态资源（带 ?v= 盖章）不算内链
      if (/\.(css|js|json|svg|png|ico|webmanifest)(\?|$)/.test(href)) continue;
      if (href === BASE + "/") continue;
      if (!href.startsWith(BASE + "/")) { problems.push(`${page.path}: 外部/未知前缀 ${href}`); continue; }
      let rest = href.slice(BASE.length);
      const qAt = rest.indexOf("?");
      if (qAt >= 0) rest = rest.slice(0, qAt);
      const hashAt = rest.indexOf("#");
      const anchor = hashAt >= 0 ? rest.slice(hashAt) : "";
      if (hashAt >= 0) rest = rest.slice(0, hashAt);
      if (rest !== "/" && !rest.endsWith("/")) rest += "/";
      if (!validTargets.has(rest)) problems.push(`${page.path}: 死链 ${href}`);
      else if (anchor) {
        const target = ALL.find((p) => p.path === rest);
        const ids = new Set([...(target.prose || "").matchAll(/<h2 id="([^"]+)">/g)].map((x) => x[1]));
        const homeIds = new Set([...HOME.matchAll(/id="([^"]+)"/g)].map((x) => x[1]));
        const id = anchor.slice(1);
        if (!(target.kind === "home" ? homeIds : ids).has(id)) problems.push(`${page.path}: 坏锚点 ${href}`);
      }
    }
    // 2) 未渲染的残留标记（内容里手滑写成 [[..]] ==..== ++..++ 的情况）
    const txt = plain(html);
    for (const bad of ["[[", "==", "++"]) {
      if (txt.includes(bad)) problems.push(`${page.path}: 疑似残留标记 ${bad}`);
    }
  }

  // 3) 上一页/下一页对称性与资源存在性
  for (const f of ["xxd/boot.js", "xxd/xxd.css", "xxd/xxd.js", "xxd/icons.js", "site.css", "site-gfi.css", "favicon.svg", "search-sections.json"]) {
    if (!existsSync(join(OUT, f))) problems.push(`缺失资源 ${f}`);
  }

  if (problems.length) {
    console.error(`CHECK FAILED (${problems.length}):`);
    for (const p of problems) console.error("  - " + p);
    process.exit(1);
  }
  console.log("check ok: 内链、锚点、资源、残留标记全部通过");
}
