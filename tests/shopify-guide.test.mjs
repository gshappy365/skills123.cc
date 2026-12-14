import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { promisify } from "node:util";

import { searchCatalogue } from "../site/assets/js/catalogue-search.js";

const execFileAsync = promisify(execFile);
const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const siteRoot = fileURLToPath(new URL("../site/", import.meta.url));
const guideRoot = path.join(siteRoot, "guides/shopify-handbook");
const guideBase = "/guides/shopify-handbook/";

const CATEGORY_COUNTS = { basic: 39, advanced: 94, liquid: 42, tools: 3 };
const GENERAL_COUNT = 24;

async function handbookCounts() {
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

async function walk(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, out);
    else out.push(full);
  }
  return out;
}

function localTarget(reference) {
  const pathname = reference.split(/[?#]/, 1)[0];
  if (!pathname.startsWith("/")) return null;
  // 顶栏那个「← Skills123」按设计指向宿主站点根，是全站唯一允许逃出前缀的链接
  if (pathname === "/") return path.join(siteRoot, "index.html");
  assert.ok(pathname.startsWith(guideBase), `站内链接缺少专题前缀：${reference}`);
  const rel = pathname.slice(guideBase.length);
  return pathname.endsWith("/") || rel === ""
    ? path.join(guideRoot, rel, "index.html")
    : path.join(guideRoot, rel);
}

function fileFromUrl(url) {
  const clean = url.split("#")[0];
  if (clean === guideBase) return path.join(guideRoot, "index.html");
  return path.join(guideRoot, clean.slice(guideBase.length), "index.html");
}

function pathOnly(url) {
  return url.split("#")[0];
}

const RETIRED_HB2_URLS = [
  "/guides/shopify-handbook/docs/getting-started/how-to-choose-shopify-theme/",
  "/guides/shopify-handbook/docs/themes/shopify-free-vs-paid-theme-guide/",
  "/guides/shopify-handbook/docs/themes/shopify-free-theme-vs-custom-theme/",
  "/guides/shopify-handbook/docs/marketing/email-marketing-setup/",
  "/guides/shopify-handbook/docs/products-orders/inventory-management-basics/",
  "/guides/shopify-handbook/docs/products-orders/inventory-optimization/",
  "/guides/shopify-handbook/docs/themes/improving-web-performance/",
  "/guides/shopify-handbook/docs/apps-api/shopify-headless-intro/",
  "/guides/shopify-handbook/docs/apps-api/headless-commerce-architecture/",
];

const MERGED_PAGE_URLS = [
  "/guides/shopify-handbook/docs/themes/choose-a-theme/",
  "/guides/shopify-handbook/docs/marketing/email-marketing/",
  "/guides/shopify-handbook/docs/products-orders/inventory/",
  "/guides/shopify-handbook/docs/performance/web-performance/",
  "/guides/shopify-handbook/docs/apps-api/headless/",
];

function mergeRows(markdown) {
  return markdown
    .split("\n")
    .filter((line) => line.startsWith("| ") && line.includes("/guides/shopify-handbook/"))
    .map((line) =>
      line
        .split("|")
        .map((cell) => cell.trim().replaceAll("`", ""))
        .filter(Boolean)
    )
    .filter((cells) => cells.length >= 4 && cells[1].startsWith("/guides/"))
    .map((cells) => ({
      source: cells[1],
      target: cells[2],
      heading: cells[3],
    }));
}

function decodeLabel(text) {
  return text
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replace(/\s+/g, " ")
    .trim();
}

async function loadRedirects() {
  return JSON.parse(await readFile(path.join(guideRoot, "redirects.json"), "utf8"));
}

test("Shopify 专题知识库保留旧栏目 stub 与资料页", async () => {
  for (const [category, count] of Object.entries(CATEGORY_COUNTS)) {
    const pages = (await walk(path.join(guideRoot, category))).filter((file) =>
      file.endsWith("index.html")
    );
    assert.equal(pages.length, count, `${category} 栏目页数`);
  }

  const htmlFiles = (await walk(guideRoot)).filter((file) => file.endsWith(".html"));
  const generalPages = htmlFiles.filter((file) =>
    /^(?:topics|about|cases|contact|pricing|terms|privacy-policy|shopify-independent-site)\//.test(
      path.relative(guideRoot, file).replaceAll(path.sep, "/")
    )
  );
  assert.equal(generalPages.length, GENERAL_COUNT, "专题与站点资料页数");
});

test("每条旧手册 URL 都有重定向目标，每条新 URL 都能落到文件", async () => {
  const redirects = await loadRedirects();
  const oldUrls = Object.keys(redirects).sort();
  assert.ok(oldUrls.length >= 203, `旧 URL 数偏少：${oldUrls.length}`);

  for (const oldUrl of oldUrls) {
    assert.ok(oldUrl.startsWith(guideBase), oldUrl);
    const target = redirects[oldUrl];
    assert.ok(typeof target === "string" && target.startsWith(guideBase), oldUrl);
    await assert.doesNotReject(access(fileFromUrl(target)), `新 URL 缺少文件：${target}`);
    await assert.doesNotReject(access(fileFromUrl(oldUrl)), `旧 URL 缺少 stub 或首页：${oldUrl}`);
  }

  const registration = redirects["/guides/shopify-handbook/basic/shopify-registration/"];
  assert.equal(registration, "/guides/shopify-handbook/docs/getting-started/register-your-store/");
});

test("Skills123 首页与全局搜索只暴露专题入口", async () => {
  const [home, guideData, catalog] = await Promise.all([
    readFile(path.join(siteRoot, "index.html"), "utf8"),
    readFile(path.join(siteRoot, "assets/data/guides.json"), "utf8").then(JSON.parse),
    readFile(path.join(siteRoot, "assets/data/catalog.json"), "utf8").then(JSON.parse),
  ]);

  assert.match(home, /href="\/guides\/shopify-handbook\/"[^>]*>专题知识库/);
  assert.match(home, /id="topic-guides"/);

  const counts = await handbookCounts();
  const guide = guideData.find((item) => item.id === "shopify-handbook");
  assert.equal(guide.articleCount, counts.articleCount);
  assert.equal(guide.topicCount, counts.topicCount);
  assert.equal(guide.href, guideBase);
  assert.match(
    home,
    new RegExp(`${counts.articleCount} 篇文章<br>${counts.topicCount} 个主题`)
  );

  const handbookHome = await readFile(fileFromUrl(guideBase), "utf8");
  assert.match(
    handbookHome,
    new RegExp(
      `${counts.articleCount} 篇教程 · 5 大栏目 · ${counts.topicCount} 个专题`
    )
  );
  assert.match(handbookHome, new RegExp(`搜索 ${counts.articleCount} 篇教程`));

  const result = searchCatalogue({
    catalog,
    packageSkills: {},
    guides: guideData,
    query: "Liquid",
  });
  const match = result.guideMatches.find((item) => item.href === guideBase);
  assert.ok(match, "全局搜索应命中 Shopify 专题入口");
  assert.equal("articles" in match, false);
});

test("代表文章通过本地静态路由发布且不暴露上游来源", async () => {
  const redirects = await loadRedirects();
  const routes = [
    redirects["/guides/shopify-handbook/basic/getting-started/"],
    redirects["/guides/shopify-handbook/advanced/shopify-seo/"],
    redirects["/guides/shopify-handbook/liquid/getting-started/"],
    redirects["/guides/shopify-handbook/topics/seo/"],
  ];

  for (const route of routes) {
    const html = await readFile(fileFromUrl(route), "utf8");
    assert.match(html, /class="xxd-prose"/, route);
    assert.doesNotMatch(
      html,
      /shopify\.baoea\.com|shopify\.pxf\.io|will@baoea\.com|callbaoea/i,
      route
    );
    assert.doesNotMatch(html, /查看原文|内容来源/, route);
  }

  const gettingStarted = await readFile(
    fileFromUrl(redirects["/guides/shopify-handbook/basic/getting-started/"]),
    "utf8"
  );
  assert.match(
    gettingStarted,
    /href="\/guides\/shopify-handbook\/docs\/getting-started\/register-your-store\/"/
  );

  const oldRegistration = await readFile(
    fileFromUrl("/guides/shopify-handbook/basic/shopify-registration/"),
    "utf8"
  );
  assert.match(
    oldRegistration,
    /\/guides\/shopify-handbook\/docs\/getting-started\/register-your-store\//
  );
});

test("全部专题页面只引用可用的本地路由与本地图片", async () => {
  const htmlFiles = (await walk(guideRoot)).filter((file) => file.endsWith(".html"));
  const references = new Set();
  const images = new Set();

  for (const file of htmlFiles) {
    const html = await readFile(file, "utf8");
    const rel = path.relative(guideRoot, file).replaceAll(path.sep, "/");
    assert.doesNotMatch(
      html,
      /shopify\.baoea\.com|shopify\.pxf\.io|impactradius-go\.com|will@baoea\.com|callbaoea/i,
      rel
    );
    assert.doesNotMatch(
      html,
      /spm_id_from|vd_source|一键三连|会员赞助|解锁完整内容|此内容仅限VIP会员访问|会员专享特权|创作不易|1对1(?:专家)?咨询/i,
      rel
    );
    for (const match of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      references.add(match[1].split(/[?#]/, 1)[0]);
    }
    for (const match of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
      images.add(match[1]);
    }
  }

  for (const reference of references) {
    const target = localTarget(reference);
    if (!target) continue;
    await assert.doesNotReject(access(target), `缺少本地资源或路由：${reference}`);
  }

  assert.ok(images.size > 0, "专题应包含本地图片");
  for (const image of images) {
    assert.match(
      image,
      /^\/guides\/shopify-handbook\/assets\//,
      `专题图片应来自本地快照：${image}`
    );
  }
});

test("首页栏目入口和旧栏目地址离开手册首页", async () => {
  const redirects = await loadRedirects();
  const home = await readFile(fileFromUrl(guideBase), "utf8");
  const docsHome = "/guides/shopify-handbook/docs/";
  const categoryHomes = [
    "/guides/shopify-handbook/basic/",
    "/guides/shopify-handbook/advanced/",
    "/guides/shopify-handbook/liquid/",
    "/guides/shopify-handbook/tools/",
    "/guides/shopify-handbook/topics/",
  ];

  const cardHrefs = [...home.matchAll(/<a class="sh-(?:btn|cat)" href="([^"]+)"/g)].map(
    (match) => match[1]
  );
  assert.ok(cardHrefs.length >= 6, "首页应保留从零开始学和五个栏目卡片");
  for (const href of cardHrefs) {
    assert.notEqual(href, guideBase, href);
    assert.notEqual(href, docsHome, href);
    assert.ok(categoryHomes.some((oldUrl) => redirects[oldUrl] === href), href);
  }

  for (const oldUrl of categoryHomes) {
    const target = redirects[oldUrl];
    assert.notEqual(target, guideBase, oldUrl);
    assert.notEqual(target, docsHome, oldUrl);
    const listing = await readFile(fileFromUrl(target), "utf8");
    assert.doesNotMatch(listing, /data-handbook-redirect=/, target);
    assert.match(listing, /<h1\b/, target);

    const stub = await readFile(fileFromUrl(oldUrl), "utf8");
    assert.match(stub, /data-handbook-redirect=/, oldUrl);
    assert.match(stub, new RegExp(target.replaceAll("/", "\\/")), oldUrl);
  }
});

test("侧栏文章链接显示文章标题而不是站点名", async () => {
  const html = await readFile(
    fileFromUrl("/guides/shopify-handbook/docs/getting-started/register-your-store/"),
    "utf8"
  );
  const nav = html.match(/<nav class="xxd-sidebar[\s\S]*?<\/nav>/)?.[0] || "";
  const items = [
    ...nav.matchAll(
      /<a class="xxd-sidebar__item"[^>]*href="(\/guides\/shopify-handbook\/docs\/[^"]+)"[^>]*>\s*<span>([^<]*)<\/span>/g
    ),
  ].map((match) => ({ href: match[1], label: decodeLabel(match[2]) }));

  const articles = items.filter((item) => item.label !== "概览");
  assert.ok(articles.length > 0, "注册页侧栏应列出文章");

  const siteName = "Shopify 独立站手册";
  const siteNamed = articles.filter((item) => item.label === siteName);
  assert.equal(
    siteNamed.length,
    0,
    `侧栏文章链接不应写成站点名：${siteNamed.length} 条仍是 ${siteName}`
  );

  for (const item of articles) {
    const article = await readFile(fileFromUrl(item.href), "utf8");
    const title = decodeLabel(
      (article.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "").replace(
        /\s·\sShopify 独立站手册$/,
        ""
      )
    );
    assert.equal(item.label, title, `${item.href} 侧栏应显示文章标题`);
  }
});

test("Liquid 快速入门只出现在主题开发与 Liquid 分组", async () => {
  const html = await readFile(
    fileFromUrl("/guides/shopify-handbook/docs/theme-dev/getting-started/"),
    "utf8"
  );
  const nav = html.match(/<nav class="xxd-sidebar[\s\S]*?<\/nav>/)?.[0] || "";
  const liquidUrl = "/guides/shopify-handbook/docs/theme-dev/getting-started/";
  const themes = nav.match(/id="site-nav-themes"[\s\S]*?<\/details>/)?.[0] || "";
  const themeDev = nav.match(/id="site-nav-theme-dev"[\s\S]*?<\/details>/)?.[0] || "";

  assert.equal(nav.split(liquidUrl).length - 1, 1);
  assert.match(themeDev, new RegExp(liquidUrl.replaceAll("/", "\\/")));
  assert.doesNotMatch(themes, new RegExp(liquidUrl.replaceAll("/", "\\/")));
  assert.match(nav, /id="site-nav-theme-dev"[^>]*\sopen/);
  assert.doesNotMatch(nav, /id="site-nav-themes"[^>]*\sopen/);
});

test("合并表里的旧 URL 指向合并页上的标题", async () => {
  const redirects = await loadRedirects();
  const ia = await readFile(
    path.join(fileURLToPath(new URL("..", import.meta.url)), "docs/shopify-handbook-ia.md"),
    "utf8"
  );
  const rows = mergeRows(ia);
  assert.ok(rows.length >= 3, "合并表应列出主题选择簇");

  for (const row of rows) {
    const target = redirects[row.source];
    const stub = await readFile(fileFromUrl(row.source), "utf8");
    assert.match(stub, /data-handbook-redirect=/, row.source);
    const page = await readFile(fileFromUrl(row.target), "utf8");
    assert.match(page, new RegExp(`id="${row.heading}"`), row.heading);
    assert.doesNotMatch(page, /data-handbook-redirect=/, row.target);
    if (target?.includes("#")) {
      assert.equal(target, `${row.target}#${row.heading}`, row.source);
      assert.match(stub, new RegExp(target.replaceAll("/", "\\/")), row.source);
    } else {
      assert.equal(target, row.target, row.source);
      assert.match(stub, new RegExp(row.target.replaceAll("/", "\\/")), row.source);
    }
  }

  const merged = await readFile(
    fileFromUrl("/guides/shopify-handbook/docs/themes/choose-a-theme/"),
    "utf8"
  );
  const toc = merged.match(/<ul class="xxd-toc"[\s\S]*?<\/ul>/)?.[0] || "";
  assert.match(toc, /href="#choose-a-theme"/);
  assert.match(toc, /data-depth="3"/);
  assert.match(merged, /<h2\b/);
  assert.match(merged, /<h3\b/);

  const themes = merged.match(/id="site-nav-themes"[\s\S]*?<\/details>/)?.[0] || "";
  const choose = "/guides/shopify-handbook/docs/themes/choose-a-theme/";
  assert.equal(themes.split(choose).length - 1, 1);
  assert.match(themes, /选主题/);
  assert.doesNotMatch(themes, /how-to-choose-shopify-theme/);
  assert.doesNotMatch(themes, /shopify-free-vs-paid-theme-guide/);
  assert.doesNotMatch(themes, /shopify-free-theme-vs-custom-theme/);

  const liquid = await readFile(
    fileFromUrl("/guides/shopify-handbook/docs/theme-dev/getting-started/"),
    "utf8"
  );
  assert.doesNotMatch(liquid, /data-handbook-redirect=/);
  assert.match(liquid, /Liquid 快速入门/);
});

test("退休的 hb-2 文章地址保留 stub，并写明合并页和标题", async () => {
  const redirects = await loadRedirects();
  assert.equal(RETIRED_HB2_URLS.length, 9);

  for (const url of RETIRED_HB2_URLS) {
    await assert.doesNotReject(access(fileFromUrl(url)), `退休 hb-2 URL 缺少 stub：${url}`);
    const target = redirects[url];
    assert.ok(typeof target === "string" && target.includes("#"), `${url} 应在 redirects.json 写明合并页和标题`);
    const stub = await readFile(fileFromUrl(url), "utf8");
    assert.match(stub, /data-handbook-redirect=/, url);
    assert.match(stub, new RegExp(pathOnly(target).replaceAll("/", "\\/")), url);
    assert.match(stub, new RegExp(target.split("#")[1]), url);
    const page = await readFile(fileFromUrl(target), "utf8");
    assert.match(page, new RegExp(`id="${target.split("#")[1]}"`), target);
    assert.doesNotMatch(page, /data-handbook-redirect=/, pathOnly(target));
  }
});

test("合并页的上一篇和下一篇打开不同文章", async () => {
  for (const url of MERGED_PAGE_URLS) {
    const html = await readFile(fileFromUrl(url), "utf8");
    const prev = html.match(/<a href="([^"]+)" data-dir="prev">/)?.[1];
    const next = html.match(/<a href="([^"]+)" data-dir="next">/)?.[1];
    assert.ok(prev, `${url} 缺少上一篇`);
    assert.ok(next, `${url} 缺少下一篇`);
    assert.notEqual(pathOnly(prev), url, `${url} 上一篇指向当前页`);
    assert.notEqual(pathOnly(next), url, `${url} 下一篇指向当前页`);
    await assert.doesNotReject(access(fileFromUrl(prev)), prev);
    await assert.doesNotReject(access(fileFromUrl(next)), next);
  }
});

test("主题概览把选主题列成一个入口", async () => {
  const html = await readFile(
    fileFromUrl("/guides/shopify-handbook/docs/themes/"),
    "utf8"
  );
  const main = html.match(/<main id="main"[\s\S]*?<\/main>/)?.[0] || "";
  const choose = "/guides/shopify-handbook/docs/themes/choose-a-theme/";
  const listHrefs = [...main.matchAll(/<li><a href="([^"]+)"/g)].map((match) => match[1]);
  const chooseList = listHrefs.filter((href) => pathOnly(href) === choose);
  assert.equal(chooseList.length, 1, `主题概览列表应只列一次选主题：${chooseList.join(", ")}`);
  assert.equal(chooseList[0], choose);
  assert.doesNotMatch(main, /choose-a-theme\/#free-vs-paid-theme/);
  assert.doesNotMatch(main, /choose-a-theme\/#free-vs-custom-theme/);
});

test("侧栏只在主题与店铺设计列出一次选主题", async () => {
  const html = await readFile(
    fileFromUrl("/guides/shopify-handbook/docs/themes/choose-a-theme/"),
    "utf8"
  );
  const nav = html.match(/<nav class="xxd-sidebar[\s\S]*?<\/nav>/)?.[0] || "";
  const labels = [...nav.matchAll(/<span>([^<]*)<\/span>/g)].map((match) => match[1]);
  assert.equal(
    labels.filter((label) => label === "选主题").length,
    1,
    "侧栏应只列出一次选主题"
  );
  const themes = nav.match(/id="site-nav-themes"[\s\S]*?<\/details>/)?.[0] || "";
  const gettingStarted = nav.match(/id="site-nav-getting-started"[\s\S]*?<\/details>/)?.[0] || "";
  const operations = nav.match(/id="site-nav-operations"[\s\S]*?<\/details>/)?.[0] || "";
  const buildService = nav.match(/id="site-nav-build-service"[\s\S]*?<\/details>/)?.[0] || "";
  assert.match(themes, /选主题/);
  assert.doesNotMatch(gettingStarted, /选主题/);
  assert.doesNotMatch(operations, /选主题/);
  assert.doesNotMatch(buildService, /选主题/);
  assert.doesNotMatch(operations, /docs\/marketing\/email-marketing\//);
  assert.doesNotMatch(operations, /docs\/performance\/web-performance\//);
  assert.doesNotMatch(operations, /docs\/apps-api\/headless\//);
});

test("专题内搜索索引指向带前缀的本地路由", async () => {
  const index = JSON.parse(
    await readFile(path.join(guideRoot, "search-sections.json"), "utf8")
  );
  assert.ok(index.length > 800, `细索引条目数偏少：${index.length}`);
  for (const item of index) {
    assert.ok(item.href.startsWith(guideBase), `索引路径缺少前缀：${item.href}`);
    const [pathname, heading] = item.href.split("#");
    const html = await readFile(fileFromUrl(pathname), "utf8");
    assert.doesNotMatch(html, /data-handbook-redirect=/, item.href);
    if (heading) {
      assert.match(html, new RegExp(`id="${heading}"`), item.href);
    }
  }

  const home = await readFile(fileFromUrl(guideBase), "utf8");
  const pageIndex = JSON.parse(
    home.match(
      /<script type="application\/json" id="site-search-index"[^>]*>(.*?)<\/script>/s
    )[1]
  );
  assert.ok(pageIndex.length > 100, `页面索引条目数偏少：${pageIndex.length}`);
  for (const item of pageIndex) {
    assert.ok(item.href.startsWith(guideBase), `页面索引缺少前缀：${item.href}`);
    const html = await readFile(fileFromUrl(item.href.split("#")[0]), "utf8");
    assert.doesNotMatch(html, /data-handbook-redirect=/, item.href);
  }

  const themeHit = [...pageIndex, ...index].find((item) =>
    `${item.label} ${item.keywords} ${item.href}`.includes("选主题")
  );
  assert.ok(themeHit, "搜索应能命中选主题");
  assert.equal(
    themeHit.href.split("#")[0],
    "/guides/shopify-handbook/docs/themes/choose-a-theme/"
  );

  const registerHit = pageIndex.find(
    (item) =>
      item.href.split("#")[0] ===
      "/guides/shopify-handbook/docs/getting-started/register-your-store/"
  );
  assert.ok(registerHit, "页面索引应包含注册开店页");
  assert.match(registerHit.label, /注册/);
});
