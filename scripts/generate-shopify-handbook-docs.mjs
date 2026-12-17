#!/usr/bin/env node
import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const guideRoot = path.join(repoRoot, "site/guides/shopify-handbook");
const guideBase = "/guides/shopify-handbook/";
const docsHome = `${guideBase}docs/`;
const SITE_NAME = "Shopify 独立站手册";

let handbookCounts = { articleCount: 0, topicCount: 0 };

const TOPIC_ORDER = [
  "getting-started",
  "payments",
  "products-orders",
  "themes",
  "theme-dev",
  "apps-api",
  "seo",
  "performance",
  "marketing",
  "conversion",
  "cross-border",
  "analytics",
  "ai",
  "operations",
  "build-service",
  "updates",
];

const LEAF_OVERRIDES = {
  [`${guideBase}basic/shopify-registration/`]: "register-your-store",
};

const SITE_PAGES = new Set([
  `${guideBase}about/`,
  `${guideBase}cases/`,
  `${guideBase}contact/`,
  `${guideBase}pricing/`,
  `${guideBase}privacy-policy/`,
  `${guideBase}shopify-independent-site/`,
  `${guideBase}terms/`,
]);

const CATEGORY_HOMES = new Set([
  `${guideBase}advanced/`,
  `${guideBase}basic/`,
  `${guideBase}liquid/`,
  `${guideBase}tools/`,
  `${guideBase}topics/`,
]);

const CATEGORY_DESTINATIONS = {
  [`${guideBase}basic/`]: `${docsHome}basic/`,
  [`${guideBase}advanced/`]: `${docsHome}advanced/`,
  [`${guideBase}liquid/`]: `${docsHome}liquid/`,
  [`${guideBase}tools/`]: `${docsHome}tools/`,
  [`${guideBase}topics/`]: `${docsHome}topics/`,
};

const CATEGORY_SEARCH_LABELS = [
  ["Shopify 基础教程", CATEGORY_DESTINATIONS[`${guideBase}basic/`]],
  ["Shopify 建站教程进阶指南", CATEGORY_DESTINATIONS[`${guideBase}advanced/`]],
  ["Liquid 模板语言指南", CATEGORY_DESTINATIONS[`${guideBase}liquid/`]],
  ["Shopify与跨境电商工具推荐", CATEGORY_DESTINATIONS[`${guideBase}tools/`]],
  ["Shopify 教程专题", CATEGORY_DESTINATIONS[`${guideBase}topics/`]],
];

const MERGE_CLUSTERS = [
  {
    url: `${docsHome}themes/choose-a-theme/`,
    label: "选主题",
    title: "选主题",
    description:
      "按品类、SKU 规模、免费或付费、以及是否定制来选 Shopify 主题。",
    sidebarTopic: "themes",
    prev: {
      href: `${docsHome}themes/theme-setup/`,
      label: "如何设置Shopify店铺主题",
    },
    next: {
      href: `${docsHome}themes/menu/`,
      label: "Shopify 菜单(Menu)创建与设置教程",
    },
    sources: [
      {
        oldUrl: `${guideBase}basic/how-to-choose-shopify-theme/`,
        hb2Url: `${docsHome}getting-started/how-to-choose-shopify-theme/`,
        heading: "choose-a-theme",
        prefix: "choose",
      },
      {
        oldUrl: `${guideBase}basic/shopify-free-vs-paid-theme-guide/`,
        hb2Url: `${docsHome}themes/shopify-free-vs-paid-theme-guide/`,
        heading: "free-vs-paid-theme",
        prefix: "paid",
      },
      {
        oldUrl: `${guideBase}advanced/shopify-free-theme-vs-custom-theme/`,
        hb2Url: `${docsHome}themes/shopify-free-theme-vs-custom-theme/`,
        heading: "free-vs-custom-theme",
        prefix: "custom",
      },
    ],
  },
  {
    url: `${docsHome}marketing/email-marketing/`,
    label: "Shopify 邮件营销",
    title: "Shopify 邮件营销",
    description:
      "从工具选型、订阅列表、自动化流程到可达性与合规，完成 Shopify 邮件营销设置。",
    prev: {
      href: `${docsHome}marketing/tiktok-shop-integration/`,
      label: "Shopify × TikTok Shop 集成指南",
    },
    next: {
      href: `${docsHome}marketing/content-marketing/`,
      label: "内容营销策略指南",
    },
    sources: [
      {
        oldUrl: `${guideBase}advanced/email-marketing/`,
        hb2Url: `${docsHome}marketing/email-marketing/`,
        heading: "email-marketing",
        prefix: "email",
      },
      {
        oldUrl: `${guideBase}basic/email-marketing-setup/`,
        hb2Url: `${docsHome}marketing/email-marketing-setup/`,
        heading: "email-marketing-setup",
        prefix: "email-setup",
      },
    ],
  },
  {
    url: `${docsHome}products-orders/inventory/`,
    label: "Shopify 库存管理",
    title: "Shopify 库存管理",
    description:
      "从 SKU、库存追踪、多地点库存到安全库存、补货点和多仓同步，管理 Shopify 库存。",
    prev: {
      href: `${docsHome}analytics/shopify-analytics-setup/`,
      label: "Shopify数据分析设置完整指南",
    },
    next: {
      href: `${docsHome}getting-started/store-security-setup/`,
      label: "Shopify店铺安全设置",
    },
    sources: [
      {
        oldUrl: `${guideBase}basic/inventory-management-basics/`,
        hb2Url: `${docsHome}products-orders/inventory-management-basics/`,
        heading: "inventory-basics",
        prefix: "inv-basic",
      },
      {
        oldUrl: `${guideBase}advanced/inventory-optimization/`,
        hb2Url: `${docsHome}products-orders/inventory-optimization/`,
        heading: "inventory-optimization",
        prefix: "inv-opt",
      },
    ],
  },
  {
    url: `${docsHome}performance/web-performance/`,
    label: "Shopify 商店性能优化",
    title: "Shopify 商店性能优化",
    description:
      "诊断 Core Web Vitals，并按页面类型优化 Shopify 商店的加载、布局和交互性能。",
    prev: {
      href: `${docsHome}seo/ai-traffic-attribution/`,
      label: "AI 搜索流量归因与度量",
    },
    next: {
      href: `${docsHome}performance/web-performance-dashboard/`,
      label: "Shopify Web 性能控制面板",
    },
    sources: [
      {
        oldUrl: `${guideBase}advanced/improving-web-performance/`,
        hb2Url: `${docsHome}themes/improving-web-performance/`,
        heading: "improving-web-performance",
        prefix: "perf-ops",
      },
      {
        oldUrl: `${guideBase}advanced/web-performance/`,
        hb2Url: `${docsHome}performance/web-performance/`,
        heading: "web-performance",
        prefix: "perf-deep",
      },
    ],
  },
  {
    url: `${docsHome}apps-api/headless/`,
    label: "Shopify Headless",
    title: "Shopify Headless",
    description:
      "先判断 Shopify 店是否值得做 Headless，再比较架构差异、实现路径和迁移风险。",
    prev: {
      href: `${docsHome}operations/shopify-plus/`,
      label: "Shopify Plus高级功能全解析",
    },
    next: {
      href: `${docsHome}cross-border/shopify-geo-redirect/`,
      label: "Shopify地理位置自动切换与重定向指南",
    },
    sources: [
      {
        oldUrl: `${guideBase}advanced/shopify-headless-intro/`,
        hb2Url: `${docsHome}apps-api/shopify-headless-intro/`,
        heading: "headless-intro",
        prefix: "headless-intro",
      },
      {
        oldUrl: `${guideBase}advanced/headless-commerce-architecture/`,
        hb2Url: `${docsHome}apps-api/headless-commerce-architecture/`,
        heading: "headless-architecture",
        prefix: "headless-arch",
      },
    ],
  },
];

const BRAND = `<svg class="site-mark" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect class="site-mark__bg" width="20" height="20" rx="4"></rect><path class="site-mark__s" d="M7.1 6.1c0-.7.5-1.1 1.4-1.1.7 0 1.3.3 1.9.9l.8-.8C10.5 4.4 9.7 4 8.5 4 6.9 4 6 4.9 6 6.2c0 2.5 3.2 2.1 3.2 3.6 0 .6-.5 1-1.4 1-.9 0-1.6-.4-2.2-1.1l-.9.9c.8.9 1.8 1.4 3.1 1.4 1.7 0 2.6-.8 2.6-2.2 0-2.6-3.3-2.2-3.3-3.7Z"></path><path class="site-mark__bag" d="M12.6 8.2v5.3l1.1-.5c.3-.1.4-.3.4-.6V8.2c0-.3-.2-.5-.5-.5h-.5c-.3 0-.5.2-.5.5Zm1.5-1.4c1 0 1.6.6 1.6 1.5v4.2c0 .7-.4 1.2-1 1.5l-3.9 1.7a1.6 1.6 0 0 1-.7.2c-.9 0-1.5-.6-1.5-1.5v-1.1l-.9.4c-.4.2-.8.1-1-.2-.2-.3-.1-.7.3-.9l1.6-.7V8.3c0-.9.6-1.5 1.5-1.5h4Z"></path></svg>`;

function stamp(bytes) {
  return createHash("sha256").update(bytes).digest("hex").slice(0, 12);
}

function decode(text) {
  return text
    .replace(/<[^>]+>/g, "")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function mainHtml(html) {
  const start = html.search(/<main\b/i);
  const end = html.toLowerCase().lastIndexOf("</main>");
  if (start >= 0 && end > start) return html.slice(start, end + 7);
  return html;
}

function innerMain(html) {
  return mainHtml(html)
    .replace(/^<main\b[^>]*>/i, "")
    .replace(/<\/main>$/i, "")
    .replace(/<footer class="site-foot">[\s\S]*?<\/footer>\s*$/i, "");
}

function isStub(html) {
  return html.includes("data-handbook-redirect=");
}

function urlFromFile(file) {
  const rel = path.relative(guideRoot, file).split(path.sep).join("/");
  if (rel === "index.html") return guideBase;
  return `${guideBase}${rel.replace(/\/index\.html$/, "/")}`;
}

function pathOnly(url) {
  return url.split("#")[0];
}

function fileFromUrl(url) {
  const clean = pathOnly(url);
  if (clean === guideBase) return path.join(guideRoot, "index.html");
  return path.join(guideRoot, clean.slice(guideBase.length), "index.html");
}

async function walkIndexHtml(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walkIndexHtml(full, out);
    else if (entry.name === "index.html") out.push(full);
  }
  return out;
}

async function topicSlugs() {
  const slugs = [];
  const topicsRoot = path.join(guideRoot, "topics");
  for (const entry of await readdir(topicsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const children = await readdir(path.join(topicsRoot, entry.name));
    if (children.includes("index.html")) slugs.push(entry.name);
  }
  return slugs.sort();
}

function leafOf(url) {
  return url.replace(/\/$/, "").split("/").at(-1);
}

function topicName(html) {
  const h1 = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const text = decode(h1?.[1] || "");
  return text.replace(/^Shopify\s+/, "").replace(/专题$/, "").trim() || text;
}

function pageTitle(html) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/i);
  return decode(title?.[1] || "").replace(new RegExp(`\\s·\\s${SITE_NAME}$`), "");
}

function pageDescription(html) {
  const desc = html.match(/<meta name="description" content="([^"]*)"/i);
  return desc?.[1] || "";
}

function navLabel(html, url) {
  if (!html || !url) return "";
  const escaped = url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(
    new RegExp(`href="${escaped}"[^>]*><span>([\\s\\S]*?)</span>`, "i")
  );
  return match ? decode(match[1]) : "";
}

function usableLabel(label) {
  return label && label !== SITE_NAME ? label : "";
}

function articleLabel(homeHtml, articleHtml, oldUrl, newUrl) {
  for (const label of [
    navLabel(homeHtml, oldUrl),
    navLabel(articleHtml, oldUrl),
    navLabel(homeHtml, newUrl),
    navLabel(articleHtml, newUrl),
    pageTitle(articleHtml),
  ]) {
    const next = usableLabel(label);
    if (next) return next;
  }
  return pageTitle(articleHtml);
}

function reverseRedirects(redirects) {
  const reverse = {};
  for (const [oldUrl, next] of Object.entries(redirects)) {
    const dest = pathOnly(next);
    if (!reverse[dest]) reverse[dest] = [];
    reverse[dest].push(oldUrl);
  }
  return reverse;
}

function membershipFromMain(html, reverse = {}) {
  const main = mainHtml(html);
  const found = new Set();
  for (const match of main.matchAll(/href="(\/guides\/shopify-handbook\/[^"#?]+\/?)(?:[?#][^"]*)?"/g)) {
    const href = match[1].endsWith("/") ? match[1] : `${match[1]}/`;
    const mapped = reverse[href];
    const oldUrls = Array.isArray(mapped) ? mapped : [mapped || href];
    for (const oldUrl of oldUrls) {
      if (oldUrl.startsWith(guideBase) && oldUrl !== guideBase) found.add(oldUrl);
    }
  }
  return [...found].filter(
    (href) => !href.startsWith(`${guideBase}topics/`) && !href.startsWith(docsHome)
  );
}

function rewriteHref(href, redirects) {
  if (!href.startsWith("/")) return href;
  const hashIndex = href.indexOf("#");
  const pathPart = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const queryIndex = pathPart.indexOf("?");
  const clean = queryIndex >= 0 ? pathPart.slice(0, queryIndex) : pathPart;
  const query = queryIndex >= 0 ? pathPart.slice(queryIndex) : "";
  const normalized = clean.endsWith("/") || clean === "/" ? clean : `${clean}/`;
  const next = redirects[normalized] || redirects[clean] || clean;
  if (next.includes("#")) return `${pathOnly(next)}${query}#${next.split("#")[1]}`;
  return `${next}${query}${hash}`;
}

function rewriteHtml(html, redirects) {
  return html.replace(/(href|src)="(\/[^"]*)"/g, (full, attr, value) => {
    const next = rewriteHref(value, redirects);
    return `${attr}="${next}"`;
  });
}

function ensureHeadingId(body, url) {
  if (/<h[123]\b[^>]*\bid="[^"]+"/.test(body)) return body;
  const slug = url.replace(/\/$/, "").split("/").at(-1) || "page";
  return body.replace(/<h1\b([^>]*)>/, `<h1 id="${slug}"$1>`);
}

function tocHtml(body) {
  const items = [];
  for (const match of body.matchAll(/<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/gi)) {
    const id = match[2].match(/\bid="([^"]+)"/)?.[1];
    if (!id) continue;
    const depth = match[1] === "3" ? ' data-depth="3"' : "";
    items.push(
      `<li${depth}><a href="#${id}">${escapeHtml(decode(match[3]))}</a></li>`
    );
  }
  if (!items.length) return "";
  return `<nav class="site-toc" aria-label="本页目录"><p class="xxd-toc__title">本页</p><ul class="xxd-toc" data-spy>${items.join("")}</ul></nav>`;
}

function sidebarHtml(model, currentUrl) {
  const parts = [];
  const homeCurrent = currentUrl === guideBase || currentUrl === docsHome ? ' aria-current="page"' : "";
  parts.push(
    `<section class="xxd-sidebar__group"><h2 class="xxd-sidebar__label">开始</h2><a class="xxd-sidebar__item" href="${guideBase}"${homeCurrent}><span>首页</span></a></section>`
  );

  for (const slug of model.topicOrder) {
    const topic = model.topics[slug];
    const open = topic.pages.some((page) => page.url === currentUrl) || topic.overviewUrl === currentUrl;
    const overviewCurrent = topic.overviewUrl === currentUrl ? ' aria-current="page"' : "";
    const links = topic.pages
      .map((page) => {
        const current = page.url === currentUrl ? ' aria-current="page"' : "";
        return `<a class="xxd-sidebar__item" href="${page.url}"${current}><span>${escapeHtml(page.label)}</span></a>`;
      })
      .join("");
    parts.push(
      `<section class="xxd-sidebar__group"><details class="site-nav__fold site-nav__topic" id="site-nav-${slug}"${open ? " open" : ""}><summary class="xxd-sidebar__item site-nav__sub"><span>${escapeHtml(topic.name)}</span><i data-xxd-icon="ChevronRight" data-size="14"></i></summary><div class="xxd-sidebar__sub"><a class="xxd-sidebar__item" href="${topic.overviewUrl}"${overviewCurrent}><span>概览</span></a>${links}</div></details></section>`
    );
  }

  const siteOpen = model.sitePages.some((page) => page.url === currentUrl);
  const siteLinks = model.sitePages
    .map((page) => {
      const current = page.url === currentUrl ? ' aria-current="page"' : "";
      return `<a class="xxd-sidebar__item" href="${page.url}"${current}><span>${escapeHtml(page.label)}</span></a>`;
    })
    .join("");
  parts.push(
    `<section class="xxd-sidebar__group"><h2 class="xxd-sidebar__label">站点资料</h2><details class="site-nav__fold" id="site-nav-site"${siteOpen ? " open" : ""}><summary class="xxd-sidebar__item site-nav__sub"><span>关于与条款</span><i data-xxd-icon="ChevronRight" data-size="14"></i></summary><div class="xxd-sidebar__sub">${siteLinks}</div></details></section>`
  );

  return `<nav class="xxd-sidebar site-nav" id="site-nav" aria-label="网站目录"><div class="xxd-sidebar__body">${parts.join("")}</div></nav>`;
}

function chromeHead({ title, description, url, stamps, extraHead = "" }) {
  return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><meta name="description" content="${description}"><link rel="icon" href="/guides/shopify-handbook/favicon.svg" type="image/svg+xml"><meta property="og:type" content="website"><meta property="og:site_name" content="Shopify 独立站手册"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="https://skills123.cc${url}">${extraHead}<style>@layer theme, base, xxd, components, utilities, site;</style><script src="/guides/shopify-handbook/xxd/boot.js?v=${stamps.boot}" data-key="shopify-handbook" data-default-theme="system"></script><link rel="stylesheet" href="/guides/shopify-handbook/xxd/xxd.css?v=${stamps.xxd}"><link rel="stylesheet" href="/guides/shopify-handbook/site.css?v=${stamps.site}"><link rel="stylesheet" href="/guides/shopify-handbook/site-shopify.css?v=${stamps.shopify}"><script src="/guides/shopify-handbook/xxd/icons.js?v=${stamps.icons}"></script><script src="/guides/shopify-handbook/xxd/xxd.js?v=${stamps.xxdJs}"></script></head>`;
}

function chromeTop(aboutUrl) {
  return `<body class="xxd-page"><a class="xxd-sr-only-focusable" href="#main">跳到正文</a><header class="xxd-topbar site-top"><button class="xxd-btn site-menu" data-variant="ghost" data-icon-only aria-label="打开目录" id="site-menu" aria-controls="site-nav" aria-expanded="false"><i data-xxd-icon="Menu" data-size="18"></i></button><a class="xxd-logo site-brand" href="${guideBase}">${BRAND}<span class="site-brand__name">Shopify 独立站手册</span></a><span class="site-top__spacer"></span><div class="site-top__end"><button class="site-search" id="site-search" type="button" aria-label="搜索教程"><i data-xxd-icon="Search" data-size="16"></i><span>搜索 ${handbookCounts.articleCount} 篇教程</span><kbd class="xxd-kbd">⌘K</kbd></button><div class="site-tools"><a class="site-up" href="/" aria-label="返回Skills123">← Skills123</a><button class="xxd-btn site-look" data-size="sm" data-variant="ghost" data-icon-only type="button" data-xxd-popover="site-look-pop" aria-label="外观设置" data-tooltip="外观设置" data-tooltip-placement="bottom"><i data-xxd-icon="Palette" data-size="16"></i></button><div class="xxd-popover site-look-pop" id="site-look-pop" popover data-placement="bottom-end" data-opts="{&quot;locale&quot;:&quot;zh-CN&quot;,&quot;labels&quot;:{&quot;cornersDesc&quot;:&quot;关掉就是直角&quot;}}"></div><a class="xxd-btn" data-size="sm" data-variant="ghost" href="${aboutUrl}" aria-label="关于本站" data-tooltip="关于本站" data-tooltip-placement="bottom-end"><i data-xxd-icon="Info" data-size="16"></i></a></div></div></header>`;
}

function docsPage({ title, description, url, currentUrl, body, searchTag, initScript, model, stamps, aboutUrl }) {
  const toc = tocHtml(body);
  return `${chromeHead({ title, description, url, stamps })}
${chromeTop(aboutUrl)}
<div class="site-body">${sidebarHtml(model, currentUrl)}<main id="main" class="site-main">${body}<footer class="site-foot"><p>本站是 Shopify 中文教程的非官方知识库，共 ${handbookCounts.articleCount} 篇内容；界面骨架沿用 xxd-ui-kit。</p></footer></main>${toc}</div><div class="site-nav-scrim" id="site-nav-scrim"></div>${searchTag}${initScript}</body></html>`;
}

function stubPage({ title, url, target, stamps, aboutUrl, model, searchTag, initScript }) {
  const body = `<article class="sh-doc sh-stub"><h1>这篇教程已搬到新地址</h1><p>旧地址 <code>${escapeHtml(url)}</code> 现在指向新文档树。</p><p>新地址 <code>${escapeHtml(target)}</code></p><p><a href="${target}">打开新地址</a></p></article>`;
  return `${chromeHead({
    title,
    description: "这篇教程已搬到新地址",
    url,
    stamps,
    extraHead: `<meta http-equiv="refresh" content="8;url=${target}">`,
  })}${chromeTop(aboutUrl).replace('<body class="xxd-page">', `<body class="xxd-page" data-handbook-redirect="${target}">`)}
<div class="site-body">${sidebarHtml(model, target)}<main id="main" class="site-main">${body}<footer class="site-foot"><p>本站是 Shopify 中文教程的非官方知识库，共 ${handbookCounts.articleCount} 篇内容；界面骨架沿用 xxd-ui-kit。</p></footer></main></div><div class="site-nav-scrim" id="site-nav-scrim"></div>${searchTag}${initScript}</body></html>`;
}

function extractSearchTag(html) {
  const start = html.search(
    /<script type="application\/json" id="site-search-index"/
  );
  if (start < 0) throw new Error("missing site-search-index");
  const init = html.indexOf("(() => {", start);
  const end = html.lastIndexOf("</script>", init > start ? init : html.length);
  if (end < start) throw new Error("missing site-search-index close");
  return html.slice(start, end + "</script>".length);
}

function extractInit(html) {
  const matches = [...html.matchAll(/<script>\s*\(\(\) => \{[\s\S]*?<\/script>/g)];
  if (!matches.length) throw new Error("missing init script");
  return matches.at(-1)[0];
}

function rewriteSearchHref(item, redirects) {
  const next = rewriteHref(item.href, redirects);
  const hashIndex = next.indexOf("#");
  const pathOnly = hashIndex >= 0 ? next.slice(0, hashIndex) : next;
  const hash = hashIndex >= 0 ? next.slice(hashIndex) : "";
  if (pathOnly !== docsHome && pathOnly !== guideBase) return next;
  for (const [label, dest] of CATEGORY_SEARCH_LABELS) {
    if (item.label === label || item.label.startsWith(`${label} ›`)) {
      return `${dest}${hash}`;
    }
  }
  return next;
}

function rewriteSearchTag(tag, redirects) {
  const start = tag.indexOf(">") + 1;
  const end = tag.lastIndexOf("</script>");
  const json = JSON.parse(tag.slice(start, end));
  for (const item of json) item.href = rewriteSearchHref(item, redirects);
  return `${tag.slice(0, start)}${JSON.stringify(json)}</script>`;
}

function jsonForHtml(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function searchTagFromPages(template, pages) {
  const start = template.indexOf(">") + 1;
  return `${template.slice(0, start)}${jsonForHtml(pages)}</script>`;
}

function proseText(html) {
  return decode(mainHtml(html).replace(/<script[\s\S]*?<\/script>/gi, " "));
}

function headingEntries(html) {
  const entries = [];
  for (const match of mainHtml(html).matchAll(
    /<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/gi
  )) {
    const id = match[2].match(/\bid="([^"]+)"/)?.[1];
    const text = decode(match[3]);
    if (!id || !text) continue;
    entries.push({ id, text, depth: Number(match[1]) });
  }
  return entries;
}

async function walkHtml(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "assets" || entry.name === "xxd") continue;
      await walkHtml(full, out);
    } else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

async function loadInventory() {
  const { stdout } = await execFileAsync(
    process.execPath,
    ["scripts/inventory-shopify-handbook.mjs"],
    { cwd: repoRoot, encoding: "utf8" }
  );
  const topicCount = Number(
    stdout.split("\n").find((line) => line.startsWith("topicCount\t"))?.split("\t")[1]
  );
  const articleCount = Number(
    stdout
      .split("\n")
      .find((line) => line.startsWith("articleHrefCount\t"))
      ?.split("\t")[1]
  );
  return { articleCount, topicCount };
}

async function buildSearchIndexes() {
  const pages = [];
  const sections = [];
  const files = (await walkIndexHtml(guideRoot)).sort();
  for (const file of files) {
    const html = await readFile(file, "utf8");
    if (isStub(html)) continue;
    const url = urlFromFile(file);
    const label = pageTitle(html) || SITE_NAME;
    const hint = url === guideBase || url === docsHome ? SITE_NAME : label;
    const keywords = [label, pageDescription(html), proseText(html)]
      .filter(Boolean)
      .join(" ")
      .slice(0, 1200);
    pages.push({ label, hint, keywords, href: url });
    for (const heading of headingEntries(html)) {
      sections.push({
        label: `${label} › ${heading.text}`,
        hint: label,
        keywords: `${heading.text} ${label}`,
        href: `${url}#${heading.id}`,
      });
    }
  }
  return { pages, sections };
}

function stampHandbookCounts(html, counts) {
  return html
    .replaceAll(/搜索 \d+ 篇教程/g, `搜索 ${counts.articleCount} 篇教程`)
    .replaceAll(/共 \d+ 篇内容/g, `共 ${counts.articleCount} 篇内容`)
    .replaceAll(/\d+ 篇教程 · 5 大栏目 · \d+ 个专题/g, `${counts.articleCount} 篇教程 · 5 大栏目 · ${counts.topicCount} 个专题`)
    .replaceAll(/\d+ 篇中文实战教程/g, `${counts.articleCount} 篇中文实战教程`);
}

async function writeSiteCounts(counts) {
  const guidesPath = path.join(repoRoot, "site/assets/data/guides.json");
  const guides = JSON.parse(await readFile(guidesPath, "utf8"));
  const guide = guides.find((item) => item.id === "shopify-handbook");
  if (!guide) throw new Error("guides.json is missing shopify-handbook");
  guide.articleCount = counts.articleCount;
  guide.topicCount = counts.topicCount;
  guide.description = `从注册开店、商品收款到 Liquid 主题开发的 ${counts.articleCount} 篇中文实战教程。`;
  await writeFile(guidesPath, `${JSON.stringify(guides, null, 2)}\n`);

  const homePath = path.join(repoRoot, "site/index.html");
  const home = await readFile(homePath, "utf8");
  const next = home.replace(
    /(<a class="topic-guide-row" href="\/guides\/shopify-handbook\/">[\s\S]*?<span class="package-metrics">)[^<]+<br>[^<]+(<\/span>)/,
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
  await writeFile(
    path.join(guideRoot, "search-sections.json"),
    `${JSON.stringify(sections)}\n`
  );

  const files = await walkHtml(guideRoot);
  for (const file of files) {
    const html = await readFile(file, "utf8");
    if (!html.includes('id="site-search-index"')) continue;
    const start = html.search(
      /<script type="application\/json" id="site-search-index"/
    );
    const initAt = html.indexOf("(() => {", start);
    const initScript = html.lastIndexOf("<script", initAt);
    const tag = extractSearchTag(html);
    const nextTag = searchTagFromPages(tag, pages);
    const repaired = `${html.slice(0, start)}${nextTag}${html.slice(initScript)}`;
    await writeFile(file, stampHandbookCounts(repaired, handbookCounts));
  }
  await writeSiteCounts(handbookCounts);
  console.log(
    `rebuilt search for ${pages.length} pages and ${sections.length} sections; articleCount ${handbookCounts.articleCount}; topicCount ${handbookCounts.topicCount}`
  );
}

function overviewFor(targetUrl, model) {
  if (targetUrl === docsHome || targetUrl === guideBase) return docsHome;
  if (!targetUrl.startsWith(docsHome)) return guideBase;
  const slug = targetUrl.slice(docsHome.length).replace(/\/$/, "").split("/")[0];
  if (model.topics[slug]) return `${docsHome}${slug}/`;
  if (slug === "site") return `${docsHome}topics/`;
  if (Object.values(CATEGORY_DESTINATIONS).includes(`${docsHome}${slug}/`)) {
    return `${docsHome}${slug}/`;
  }
  return docsHome;
}

function retargetCrumbs(body, overviewUrl) {
  return body.replace(/<nav class="sh-crumb"[\s\S]*?<\/nav>/g, (nav) => {
    const links = [...nav.matchAll(/<a href="[^"]*">([\s\S]*?)<\/a>/g)];
    if (!links.length) return nav;
    let next = nav.replace(links[0][0], `<a href="${guideBase}">${links[0][1]}</a>`);
    if (links[1]) {
      next = next.replace(links[1][0], `<a href="${overviewUrl}">${links[1][1]}</a>`);
    }
    return next;
  });
}

function extractProse(html) {
  const start = html.indexOf('<div class="xxd-prose">');
  if (start < 0) return innerMain(html);
  const from = start + '<div class="xxd-prose">'.length;
  const prev = html.indexOf('<nav class="sh-prevnext"', from);
  const end = prev >= 0 ? html.lastIndexOf("</div>", prev) : html.indexOf("</div>", from);
  return html.slice(from, end);
}

function remapHeadings(html, prefix, receiveId) {
  let usedReceive = !receiveId;
  return html.replace(/<(h[23])\b([^>]*)>/gi, (full, tag, attrs) => {
    const idMatch = attrs.match(/\bid="([^"]+)"/);
    if (!idMatch) return full;
    const nextId = usedReceive ? `${prefix}-${idMatch[1]}` : receiveId;
    usedReceive = true;
    return `<${tag}${attrs.replace(idMatch[0], `id="${nextId}"`)}>`;
  });
}

function headingSection(html, heading) {
  const marker = `id="${heading}"`;
  const start = html.indexOf(marker);
  if (start < 0) return "";
  const open = html.lastIndexOf("<h", start);
  return open >= 0 ? html.slice(open) : html.slice(start);
}

function clusterForUrl(url) {
  const dest = pathOnly(url);
  return MERGE_CLUSTERS.find((cluster) => cluster.url === dest) || null;
}

function retargetPrevNext(body, cluster) {
  return body.replace(/<nav class="sh-prevnext"[\s\S]*?<\/nav>/g, () => {
    const prev = cluster.prev;
    const next = cluster.next;
    return `<nav class="sh-prevnext" aria-label="上一篇和下一篇"><a href="${prev.href}" data-dir="prev"><small>上一篇</small><span>${escapeHtml(prev.label)}</span></a><a href="${next.href}" data-dir="next"><small>下一篇</small><span>${escapeHtml(next.label)}</span></a></nav>`;
  });
}

function collapseMergedDestinations(body) {
  const seen = new Set();
  let next = body.replace(/<li>([\s\S]*?)<\/li>/g, (full, inner) => {
    const href = inner.match(/href="([^"]+)"/)?.[1];
    const cluster = href ? clusterForUrl(href) : null;
    if (!cluster) return full;
    if (seen.has(cluster.url)) return "";
    seen.add(cluster.url);
    const rewritten = inner
      .replace(href, cluster.url)
      .replace(/>([\s\S]*?)<\/a>/, `>${escapeHtml(cluster.label)}</a>`);
    return `<li>${rewritten}</li>`;
  });
  return next.replace(/href="([^"]+)"/g, (full, href) => {
    const cluster = clusterForUrl(href);
    return cluster ? `href="${cluster.url}"` : full;
  });
}

function mergedBody(cluster, sources, linkMap, overviewUrl) {
  const primary = sources[0];
  const parts = [];
  for (const [index, source] of cluster.sources.entries()) {
    const html = sources[index];
    let prose = rewriteHtml(extractProse(html), linkMap);
    if (index === 0) {
      prose = remapHeadings(prose, source.prefix, source.heading);
    } else {
      const title = pageTitle(html) || source.heading;
      prose = `<h2 id="${source.heading}">${escapeHtml(title)}</h2>${remapHeadings(prose, source.prefix, "")}`;
    }
    parts.push(prose);
  }
  const shell = retargetCrumbs(rewriteHtml(innerMain(primary), linkMap), overviewUrl);
  const proseStart = shell.indexOf('<div class="xxd-prose">');
  if (proseStart < 0) {
    return `${shell}<div class="xxd-prose">${parts.join("")}</div>`;
  }
  const from = proseStart + '<div class="xxd-prose">'.length;
  const prev = shell.indexOf('<nav class="sh-prevnext"', from);
  const proseEnd = prev >= 0 ? shell.lastIndexOf("</div>", prev) : shell.indexOf("</div>", from);
  return `${shell.slice(0, from)}${parts.join("")}${shell.slice(proseEnd)}`;
}

async function readHtmlIfPresent(url) {
  try {
    return await readFile(fileFromUrl(url), "utf8");
  } catch {
    return "";
  }
}

function looksMerged(html, cluster) {
  return cluster.sources.slice(1).every((source) => html.includes(`id="${source.heading}"`));
}

function sourceSection(prose, cluster, source) {
  const index = cluster.sources.indexOf(source);
  let section = headingSection(prose, source.heading);
  if (!section && index === 0) section = prose;
  const nextHeading = cluster.sources[index + 1]?.heading;
  if (nextHeading) {
    const cut = section.indexOf(`id="${nextHeading}"`);
    if (cut >= 0) {
      const open = section.lastIndexOf("<h", cut);
      section = section.slice(0, open >= 0 ? open : cut);
    }
  }
  return section;
}

async function loadMergeSource(source, cluster, existingRedirects) {
  const previous = existingRedirects[source.oldUrl] || "";
  const previousPath = pathOnly(previous);
  if (previousPath && previousPath !== cluster.url) {
    const html = await readHtmlIfPresent(previousPath);
    if (html && !isStub(html)) return html;
  }
  const current = await readHtmlIfPresent(previousPath || cluster.url);
  if (current && !isStub(current) && !looksMerged(current, cluster)) return current;
  const merged = current && looksMerged(current, cluster)
    ? current
    : await readHtmlIfPresent(cluster.url);
  if (!merged || isStub(merged) || !looksMerged(merged, cluster)) {
    throw new Error(`merge source missing: ${source.oldUrl}`);
  }
  const section = sourceSection(extractProse(merged), cluster, source);
  if (!section) throw new Error(`merge heading missing: ${source.heading}`);
  const title = pageTitle(merged) || source.heading;
  return `<html><head><title>${escapeHtml(title)}</title></head><body><main><div class="xxd-prose">${section}</div></main></body></html>`;
}

async function loadSource(url, redirects) {
  const file = fileFromUrl(url);
  let html = await readFile(file, "utf8");
  if (isStub(html)) {
    const target = redirects[url];
    if (!target) throw new Error(`stub without redirect: ${url}`);
    const cluster = clusterForUrl(target);
    const source = cluster?.sources.find((item) => item.oldUrl === url);
    if (source) return loadMergeSource(source, cluster, redirects);
    html = await readFile(fileFromUrl(target), "utf8");
    if (isStub(html)) throw new Error(`stub target is also a stub: ${url} -> ${target}`);
  }
  if (CATEGORY_HOMES.has(url)) {
    const title = pageTitle(html);
    if (!title || html.includes('class="sh-home"')) {
      throw new Error(`category listing source missing for ${url}`);
    }
  }
  return html;
}

async function buildStamps() {
  const files = {
    boot: "xxd/boot.js",
    xxd: "xxd/xxd.css",
    site: "site.css",
    shopify: "site-shopify.css",
    icons: "xxd/icons.js",
    xxdJs: "xxd/xxd.js",
  };
  const stamps = {};
  for (const [key, rel] of Object.entries(files)) {
    stamps[key] = stamp(await readFile(path.join(guideRoot, rel)));
  }
  return stamps;
}

async function main() {
  if (process.argv.includes("--rebuild-search")) {
    await rebuildSearchAndCounts();
    return;
  }
  handbookCounts = await loadInventory();
  const slugs = await topicSlugs();
  const topicOrder = TOPIC_ORDER.filter((slug) => slugs.includes(slug));
  for (const slug of slugs) {
    if (!topicOrder.includes(slug)) topicOrder.push(slug);
  }

  const existingRedirects = {};
  try {
    Object.assign(
      existingRedirects,
      JSON.parse(await readFile(path.join(guideRoot, "redirects.json"), "utf8"))
    );
  } catch {
  }

  const oldUrls = (await walkIndexHtml(guideRoot))
    .map(urlFromFile)
    .filter((url) => !url.startsWith(docsHome) && url !== docsHome)
    .sort();

  const sourcePages = new Map();
  for (const url of oldUrls) {
    sourcePages.set(url, await loadSource(url, existingRedirects));
  }
  const homeHtml = sourcePages.get(guideBase);
  const searchSource = extractSearchTag(homeHtml);
  const initScript = extractInit(homeHtml);

  const labels = new Map();
  const titles = new Map();
  const descriptions = new Map();
  for (const [url, html] of sourcePages) {
    labels.set(
      url,
      articleLabel(homeHtml, html, url, existingRedirects[url] || url)
    );
    titles.set(url, pageTitle(html));
    descriptions.set(url, pageDescription(html));
  }
  labels.set(guideBase, "首页");

  const previousTargets = reverseRedirects(existingRedirects);
  const membership = new Map();
  for (const url of oldUrls) membership.set(url, new Set());
  for (const slug of topicOrder) {
    const topicUrl = `${guideBase}topics/${slug}/`;
    const html = sourcePages.get(topicUrl);
    if (!html) continue;
    for (const href of membershipFromMain(html, previousTargets)) {
      if (membership.has(href)) membership.get(href).add(slug);
    }
  }

  const redirects = {};
  redirects[guideBase] = docsHome;
  const usedPaths = new Set([docsHome]);

  for (const slug of topicOrder) {
    const old = `${guideBase}topics/${slug}/`;
    const next = `${docsHome}${slug}/`;
    redirects[old] = next;
    usedPaths.add(next);
  }

  for (const url of oldUrls) {
    if (url === guideBase || redirects[url]) continue;
    if (CATEGORY_HOMES.has(url)) {
      const next = CATEGORY_DESTINATIONS[url];
      if (!next || usedPaths.has(next)) {
        throw new Error(`category destination missing or already used: ${url}`);
      }
      redirects[url] = next;
      usedPaths.add(next);
      continue;
    }
    const leaf = LEAF_OVERRIDES[url] || leafOf(url);
    let bucket = "site";
    if (SITE_PAGES.has(url)) bucket = "site";
    else if (url.startsWith(`${guideBase}liquid/`)) bucket = "theme-dev";
    else {
      const topics = [...(membership.get(url) || [])];
      topics.sort((a, b) => topicOrder.indexOf(a) - topicOrder.indexOf(b));
      bucket = topics[0] || "operations";
    }
    let next = `${docsHome}${bucket}/${leaf}/`;
    if (usedPaths.has(next)) {
      next = `${docsHome}${bucket}/${leafOf(url.replace(/\/$/, "").split("/").at(-2))}-${leaf}/`;
    }
    usedPaths.add(next);
    redirects[url] = next;
  }

  const mergedOldUrls = new Set();
  const retiredHb2 = [];
  for (const cluster of MERGE_CLUSTERS) {
    usedPaths.add(cluster.url);
    for (const source of cluster.sources) {
      mergedOldUrls.add(source.oldUrl);
      const target = `${cluster.url}#${source.heading}`;
      const previous = pathOnly(
        source.hb2Url || redirects[source.oldUrl] || existingRedirects[source.oldUrl] || ""
      );
      if (previous && previous !== cluster.url) {
        retiredHb2.push({ url: previous, target });
        redirects[previous] = target;
      }
      redirects[source.oldUrl] = target;
    }
  }

  const model = {
    topicOrder,
    topics: {},
    sitePages: [],
  };
  for (const slug of topicOrder) {
    const old = `${guideBase}topics/${slug}/`;
    model.topics[slug] = {
      name: topicName(sourcePages.get(old) || ""),
      overviewUrl: redirects[old],
      pages: [],
    };
  }

  for (const url of oldUrls) {
    if (url === guideBase || CATEGORY_HOMES.has(url) || url.startsWith(`${guideBase}topics/`)) {
      continue;
    }
    if (mergedOldUrls.has(url)) continue;
    const page = {
      url: pathOnly(redirects[url]),
      label: labels.get(url) || titles.get(url),
    };
    if (SITE_PAGES.has(url) || url.startsWith(`${guideBase}tools/`)) {
      model.sitePages.push(page);
      continue;
    }
    const topics = url.startsWith(`${guideBase}liquid/`)
      ? ["theme-dev"]
      : [...(membership.get(url) || [])];
    if (!topics.length) topics.push("operations");
    for (const slug of topics) {
      if (model.topics[slug]) model.topics[slug].pages.push(page);
    }
  }
  for (const cluster of MERGE_CLUSTERS) {
    const topics = new Set();
    if (cluster.sidebarTopic) {
      topics.add(cluster.sidebarTopic);
    } else {
      for (const source of cluster.sources) {
        const found = source.oldUrl.startsWith(`${guideBase}liquid/`)
          ? ["theme-dev"]
          : [...(membership.get(source.oldUrl) || [])];
        for (const slug of found) topics.add(slug);
      }
    }
    const page = { url: cluster.url, label: cluster.label };
    for (const slug of topics) {
      if (model.topics[slug]) model.topics[slug].pages.push(page);
    }
  }
  model.sitePages.sort((a, b) => a.label.localeCompare(b.label, "zh"));

  const stamps = await buildStamps();
  const aboutUrl = redirects[`${guideBase}about/`];
  const linkMap = { ...redirects };
  for (const [oldUrl, previous] of Object.entries(existingRedirects)) {
    const previousPath = pathOnly(previous);
    if (redirects[oldUrl] && previousPath !== pathOnly(redirects[oldUrl])) {
      linkMap[previousPath] = redirects[oldUrl];
      linkMap[previous] = redirects[oldUrl];
    }
  }
  const searchTag = rewriteSearchTag(searchSource, linkMap);

  const sections = JSON.parse(
    await readFile(path.join(guideRoot, "search-sections.json"), "utf8")
  );
  for (const item of sections) item.href = rewriteSearchHref(item, linkMap);
  await writeFile(
    path.join(guideRoot, "search-sections.json"),
    `${JSON.stringify(sections)}\n`
  );
  await writeFile(
    path.join(guideRoot, "redirects.json"),
    `${JSON.stringify(redirects, null, 2)}\n`
  );

  const docsHomeBody = retargetCrumbs(
    rewriteHtml(innerMain(homeHtml), linkMap),
    docsHome
  );
  const homeTitle = pageTitle(homeHtml) || "Shopify 独立站手册";
  const homeDesc = pageDescription(homeHtml);

  async function writePage(url, html) {
    const file = fileFromUrl(url);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
  }

  const homePage = docsPage({
    title: homeTitle,
    description: homeDesc,
    url: docsHome,
    currentUrl: docsHome,
    body: ensureHeadingId(docsHomeBody, docsHome),
    searchTag,
    initScript,
    model,
    stamps,
    aboutUrl,
  });
  await writePage(docsHome, homePage);
  await writePage(
    guideBase,
    docsPage({
      title: homeTitle,
      description: homeDesc,
      url: guideBase,
      currentUrl: guideBase,
      body: ensureHeadingId(docsHomeBody, docsHome),
      searchTag,
      initScript,
      model,
      stamps,
      aboutUrl,
    })
  );

  for (const cluster of MERGE_CLUSTERS) {
    const existing = await readHtmlIfPresent(cluster.url);
    const body = retargetPrevNext(
      existing && looksMerged(existing, cluster)
        ? retargetCrumbs(
            rewriteHtml(innerMain(existing), linkMap),
            overviewFor(cluster.url, model)
          )
        : mergedBody(
            cluster,
            cluster.sources.map((source) => sourcePages.get(source.oldUrl)),
            linkMap,
            overviewFor(cluster.url, model)
          ),
      cluster
    );
    await writePage(
      cluster.url,
      docsPage({
        title: `${cluster.title} · Shopify 独立站手册`,
        description: cluster.description,
        url: cluster.url,
        currentUrl: cluster.url,
        body: ensureHeadingId(body, cluster.url),
        searchTag,
        initScript,
        model,
        stamps,
        aboutUrl,
      })
    );
  }

  for (const url of oldUrls) {
    if (url === guideBase) continue;
    const target = redirects[url];
    if (mergedOldUrls.has(url)) {
      await writePage(
        url,
        stubPage({
          title: "页面已移动 · Shopify 独立站手册",
          url,
          target,
          stamps,
          aboutUrl,
          model,
          searchTag,
          initScript,
        })
      );
      continue;
    }
    if (target === docsHome) {
      await writePage(
        url,
        stubPage({
          title: "页面已移动 · Shopify 独立站手册",
          url,
          target,
          stamps,
          aboutUrl,
          model,
          searchTag,
          initScript,
        })
      );
      continue;
    }

    const source = sourcePages.get(url);
    let body = retargetCrumbs(
      rewriteHtml(innerMain(source), linkMap),
      overviewFor(target, model)
    );
    if (url.startsWith(`${guideBase}topics/`)) {
      body = collapseMergedDestinations(body);
    }
    const title = `${titles.get(url)} · Shopify 独立站手册`;
    await writePage(
      target,
      docsPage({
        title,
        description: descriptions.get(url),
        url: target,
        currentUrl: target,
        body: ensureHeadingId(body, target),
        searchTag,
        initScript,
        model,
        stamps,
        aboutUrl,
      })
    );
    await writePage(
      url,
      stubPage({
        title: "页面已移动 · Shopify 独立站手册",
        url,
        target,
        stamps,
        aboutUrl,
        model,
        searchTag,
        initScript,
      })
    );
  }

  for (const retired of retiredHb2) {
    usedPaths.add(retired.url);
    await writePage(
      retired.url,
      stubPage({
        title: "页面已移动 · Shopify 独立站手册",
        url: retired.url,
        target: retired.target,
        stamps,
        aboutUrl,
        model,
        searchTag,
        initScript,
      })
    );
  }

  const keepDocs = new Set([...usedPaths].map((url) => fileFromUrl(url)));
  for (const file of await walkIndexHtml(path.join(guideRoot, "docs"))) {
    if (!keepDocs.has(file)) await rm(path.dirname(file), { recursive: true, force: true });
  }

  const notFound = await readFile(path.join(guideRoot, "404.html"), "utf8");
  const notFoundBody = retargetCrumbs(
    rewriteHtml(innerMain(notFound), linkMap),
    docsHome
  );
  await writeFile(
    path.join(guideRoot, "404.html"),
    docsPage({
      title: "页面不存在 · Shopify 独立站手册",
      description: "没有找到这个页面",
      url: `${guideBase}404/`,
      currentUrl: docsHome,
      body: ensureHeadingId(notFoundBody, `${guideBase}404/`),
      searchTag,
      initScript,
      model,
      stamps,
      aboutUrl,
    })
  );

  await rebuildSearchAndCounts();
  console.log(
    `generated ${Object.keys(redirects).length} redirects and ${usedPaths.size} docs URLs`
  );
}

await main();
