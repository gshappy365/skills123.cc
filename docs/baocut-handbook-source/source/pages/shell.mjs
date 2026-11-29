/* 页面外壳：图标、相对链接、侧栏导航、HTML 渲染。内容模块只提供正文。 */

/* ---------- 图标（lucide，MIT） ---------- */
const PATHS = {
  "menu": '<path d="M4 6h16M4 12h16M4 18h16"/>',
  "search": '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  "compass": '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  "route": '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  "book-open": '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  "files": '<path d="M20 7h-3a2 2 0 0 1-2-2V2"/><path d="M4 22h12a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v16z"/><path d="M2 6v14a2 2 0 0 0 2 2h10"/>',
  "map": '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  "info": '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  "moon": '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
};

export function icon(name, size = 16) {
  return `<i class="ui-icon" data-size="${size}"><svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${PATHS[name] || ""}</svg></i>`;
}

/* ---------- 链接：绝对路径 + 目录 URL，部署在 skills123.cc 的 /guides/baocut-handbook/ 前缀下 ---------- */
export const BASE = "/guides/baocut-handbook/";
export const SITE_URL = "https://skills123.cc";
const SECTION_INDEXES = new Set(["start", "guide", "howto", "wiki", "faq", "reference"]);

export function makeHref(from) {
  // from 仅保留 API 形状；所有站内链接都是前缀下的绝对路径
  return (to) => {
    if (to.startsWith("http") || to.startsWith("#")) return to;
    if (to === "index") return BASE;
    const toParts = SECTION_INDEXES.has(to) ? [to, "index"] : to.split("/");
    const toFile = toParts[toParts.length - 1] ?? "index";
    const rest = toParts.slice(0, -1).join("/");
    if (toFile === "index") return BASE + (rest ? rest + "/" : "");
    const last = toFile.includes(".") ? toFile : toFile + "/";
    return BASE + (rest ? rest + "/" : "") + last;
  };
}

/* ---------- 侧栏导航（顺序即栏目顺序） ---------- */
export const NAV = [
  {
    label: "开始",
    items: [
      { path: "index", title: "首页" },
      { path: "reference/flow", title: "它是怎么干活的" },
      { path: "reference/fit", title: "适不适合你" },
    ],
  },
  {
    label: "新手入门",
    index: "start",
    indexTitle: "栏目首页",
    fold: "全部 3 篇",
    items: [
      { path: "start/1-what", title: "1 · 它能帮你什么" },
      { path: "start/2-setup", title: "2 · 装上它" },
      { path: "start/3-first-task", title: "3 · 第一次剪辑" },
    ],
  },
  {
    label: "完整教程",
    index: "guide",
    indexTitle: "栏目首页",
    fold: "全部 10 篇",
    items: [
      { path: "guide/0-what", title: "0 · 它到底是什么" },
      { path: "guide/1-prereqs", title: "1 · 环境准备" },
      { path: "guide/2-install", title: "2 · 安装与接入" },
      { path: "guide/3-engine", title: "3 · 选一个引擎" },
      { path: "guide/4-first-project", title: "4 · 第一个项目" },
      { path: "guide/5-subtitle", title: "5 · 字幕与翻译" },
      { path: "guide/6-dub", title: "6 · 跨语言配音" },
      { path: "guide/7-cut", title: "7 · 口播剪辑与找点" },
      { path: "guide/8-export", title: "8 · 导出与交付" },
      { path: "guide/9-maintain", title: "9 · 更新与维护" },
    ],
  },
  {
    label: "How-to 实操",
    index: "howto",
    indexTitle: "栏目首页",
    fold: "全部 6 篇",
    items: [
      { path: "howto/subtitle", title: "给视频上双语字幕" },
      { path: "howto/translate-dub", title: "英文视频翻译配音" },
      { path: "howto/cut-filler", title: "把口播剪干净" },
      { path: "howto/shorts", title: "切竖版短视频" },
      { path: "howto/explainer", title: "从零做讲解视频" },
      { path: "howto/footage", title: "修素材：超分、去抖" },
    ],
  },
  {
    label: "术语表",
    index: "wiki",
    indexTitle: "栏目首页",
    fold: "全部 6 篇",
    items: [
      { path: "wiki/timeline", title: "时间线" },
      { path: "wiki/runtime", title: "Runtime" },
      { path: "wiki/skill", title: "Skill" },
      { path: "wiki/review-link", title: "审片链接" },
      { path: "wiki/receipt", title: "变更回执" },
      { path: "wiki/cache", title: "渲染缓存" },
    ],
  },
  { label: "常见问题", index: "faq", indexTitle: "栏目首页", items: [] },
  {
    label: "站点资料",
    index: "reference",
    indexTitle: "栏目首页",
    fold: "全部 5 篇",
    items: [
      { path: "reference/flow", title: "概念全景图" },
      { path: "reference/commands", title: "命令速查" },
      { path: "reference/pitfalls", title: "十个坑" },
      { path: "reference/fit", title: "适不适合你" },
      { path: "reference/about", title: "关于本站" },
    ],
  },
];

export const PAGE_TOTAL = 37;
export const SITE = "BaoCut 新手教程";
export const REPO = "https://github.com/JimLiu/baocut";

const FAVICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><rect width="20" height="20" rx="4.5" fill="#6d3ad6"/><path d="M6.2 6.3 9.4 10l-3.2 3.7" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12.6" cy="13.4" r="1.35" fill="#fff"/></svg>`
  );

/* ---------- 侧栏 HTML ---------- */
function navHtml(current, L) {
  const item = (path, title) => {
    const cur = path === current ? ' aria-current="page"' : "";
    return `<a class="site-nav__item" href="${L(path)}"${cur}><span>${title}</span></a>`;
  };
  let out = "";
  for (const g of NAV) {
    out += `<section class="site-nav__group"><h2 class="site-nav__label">${g.label}</h2>`;
    if (g.index) out += item(g.index, g.indexTitle || "栏目首页");
    if (g.fold) {
      const id = "site-nav-" + g.label.replace(/\s+/g, "");
      out += `<details class="site-nav__fold"${g.items.some((i) => i.path === current) ? " open" : ""}><summary class="site-nav__item"><span>${g.fold}</span>${icon("chevron-right", 14)}</summary><div class="site-nav__sub">`;
      for (const it of g.items) out += item(it.path, it.title);
      out += `</div></details>`;
    } else {
      for (const it of g.items) out += item(it.path, it.title);
    }
    out += `</section>`;
  }
  return out;
}

/* ---------- 整页渲染 ---------- */
export function renderPage(page, allPages, sectionsVersion = "") {
  const L = makeHref(page.path);
  const content = page.render
    ? page.render(L)
    : typeof page.html === "function"
      ? page.html(L)
      : page.html;
  const siteTitle = page.path === "index" ? SITE : `${page.title} · ${SITE}`;
  const fullTitle = `${siteTitle} · Skills123`;
  const canonicalPath = page.path === "index" ? BASE : BASE + page.path + "/";
  const canonical = SITE_URL + canonicalPath;
  const searchItems = allPages.map((p) => ({
    label: p.searchTitle || p.title,
    hint: p.section || "开始",
    keywords: p.description || "",
    href: makeHref(page.path)(p.path),
  }));

  const tocList = page.toc === false ? "" : extractToc(content);
  const tocHtml = tocList
    ? `<nav class="site-toc" aria-label="本页目录"><p class="site-toc__title">本页</p><ul class="xxd-toc" data-spy>${tocList}</ul></nav>`
    : "";

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${page.description}">
<link rel="icon" href="${FAVICON}" type="image/svg+xml">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${page.description}">
<meta property="og:url" content="${canonical}">
<link rel="stylesheet" href="${L("assets/site.css")}">
<script src="${L("assets/site.js")}" defer></script>
</head>
<body>
<a class="xxd-sr-only" href="#main">跳到正文</a>
<header class="site-top">
  <button class="icon-btn site-menu" id="site-menu" aria-label="打开目录" aria-controls="site-nav" aria-expanded="false">${icon("menu", 18)}</button>
  <a class="site-brand" href="${L("index")}">
    <svg class="site-mark" viewBox="0 0 20 20" aria-hidden="true"><rect class="site-mark__bg" width="20" height="20" rx="4.5"/><path class="site-mark__prompt" d="M6.2 6.3 9.4 10l-3.2 3.7" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle class="site-mark__dot" cx="12.6" cy="13.4" r="1.35"/></svg>
    <span class="site-brand__name">${SITE}</span>
  </a>
  <span class="site-top__spacer"></span>
  <button class="site-search" id="site-search" type="button" aria-label="搜索教程">${icon("search", 15)}<span>搜索 ${allPages.length} 篇</span><kbd class="site-kbd">⌘K</kbd></button>
  <div class="site-tools">
    <a class="site-up" href="/">← Skills123</a>
    <button class="icon-btn" id="site-theme" type="button" aria-label="切换亮暗"></button>
    <a class="icon-btn" href="${REPO}" target="_blank" rel="noreferrer" aria-label="官方仓库" title="官方仓库">${icon("arrow-up-right", 16)}</a>
    <a class="icon-btn" href="${L("reference/about")}" aria-label="关于本站" title="关于本站">${icon("info", 16)}</a>
  </div>
</header>
<div class="site-body">
  <nav class="site-nav" id="site-nav" aria-label="网站目录">${navHtml(page.path, L)}</nav>
  <main id="main" class="site-main">
${content}
${page.home ? "" : `<footer class="site-foot"><p>非官方中文教程 · 内容依据 <a href="${REPO}" target="_blank" rel="noreferrer">JimLiu/baocut</a> 的公开文档 · 命令与行为以官方仓库为准</p></footer>`}
  </main>
  ${tocHtml}
</div>
<div class="site-nav-scrim" id="site-nav-scrim"></div>
<div class="site-palette" id="site-palette" hidden>
  <div class="site-palette__box" role="dialog" aria-label="搜索教程">
    <input class="site-palette__input" id="site-palette-input" type="text" placeholder="搜标题、命令、报错、场景……" autocomplete="off">
    <ul class="site-palette__list" id="site-palette-list"></ul>
    <p class="site-palette__hint">↑↓ 选择 · Enter 打开 · Esc 关闭</p>
  </div>
</div>
<script type="application/json" id="site-search-index" data-sections="${BASE}search-sections.json?v=${sectionsVersion}">${JSON.stringify(searchItems).replace(/</g, "\\u003c")}</script>
</body>
</html>`;
}

/* 从正文 HTML 里提取 h2 生成右栏目录 */
function extractToc(html) {
  const out = [];
  const re = /<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g;
  let m;
  while ((m = re.exec(html))) out.push({ id: m[1], text: m[2].replace(/<[^>]+>/g, "") });
  if (!out.length) return "";
  return out.map((t) => `<li><a href="#${t.id}">${t.text}</a></li>`).join("");
}

/* ---------- 文档页正文骨架（栏目页和教程页共用） ---------- */
export function docPage(def) {
  return def;
}

/* 文档页头部 + 正文 + 上下篇 */
export function doc(page, L) {
  const crumbDef = (typeof page.crumb === "function" ? page.crumb(L) : page.crumb)
    .map((c) => (typeof c.href === "function" ? { label: c.label, href: c.href(L) } : c));
  const crumb = crumbDef
    .map((c, i) =>
      c.href
        ? `<a href="${c.href}">${c.label}</a>${i < crumbDef.length - 1 ? icon("chevron-right", 13) : ""}`
        : `<span>${c.label}</span>`
    )
    .join("");
  const head = `<article class="tu-doc">
<nav class="tu-crumb" aria-label="面包屑">${crumb}</nav>
<header class="tu-doc__head">
<div class="tu-doc__eyebrow"><span class="tu-badge">${page.section}</span><span>约 ${page.minutes} 分钟</span></div>
<h1>${page.title}</h1>
<p class="tu-doc__desc">${page.desc}</p>
</header>
<div class="xxd-prose">
${page.body(L)}
</div>
${prevNext(page, L)}
</article>`;
  return head;
}

function prevNext(page, L) {
  if (!page.prev && !page.next) return "";
  const cell = (d, p) =>
    p
      ? `<a href="${L(p.path)}" data-dir="${d}"><small>${d === "prev" ? "上一篇" : "下一篇"}</small><span>${p.label}</span></a>`
      : `<span data-dir="${d}"><small>${d === "prev" ? "上一篇" : "下一篇"}</small><span>没有了</span></span>`;
  return `<nav class="tu-prevnext" aria-label="上一篇和下一篇">${cell("prev", page.prev)}${cell("next", page.next)}</nav>`;
}
