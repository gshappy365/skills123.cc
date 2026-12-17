import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("site/guides/aihero-handbook");
const required = [
  "index.html",
  "404.html",
  "search-sections.json",
  "redirects.json",
  "docs/index.html",
  "site.css",
  "site-aihero.css",
  "xxd/xxd.css",
];

for (const file of required) {
  await access(path.join(root, file)).catch(() => {
    throw new Error(`AI Hero 专题快照缺少 ${file}`);
  });
}

async function countPages(dir) {
  let total = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) total += await countPages(full);
    else if (entry.name === "index.html") total += 1;
  }
  return total;
}

const redirects = JSON.parse(await readFile(path.join(root, "redirects.json"), "utf8"));
const oldCount = Object.keys(redirects).length;
const pages = await countPages(root);
if (oldCount < 216) {
  throw new Error(`AI Hero 专题旧 URL 映射不足：${oldCount}`);
}
if (pages < oldCount) {
  throw new Error(`AI Hero 专题页数少于旧 URL 映射：${pages} < ${oldCount}`);
}

const home = await readFile(path.join(root, "index.html"), "utf8");
if (home.includes("data-handbook-redirect=") || home.includes("data-handbook-removed=")) {
  throw new Error("手册首页应直接发布文档壳，不能写成 stub");
}
if (home.includes("/guides/aihero-handbook/sandcastle/")) {
  throw new Error("手册首页仍链接 Sandcastle 文档");
}
if (!home.includes('id="site-nav"') || !home.includes("深度文章")) {
  throw new Error("手册首页缺少专题侧栏");
}

for (const [oldUrl, target] of Object.entries(redirects)) {
  const rel = oldUrl.slice("/guides/aihero-handbook/".length);
  const stub = await readFile(path.join(root, rel, "index.html"), "utf8").catch(() => "");
  const sandcastle = oldUrl.startsWith("/guides/aihero-handbook/sandcastle/");
  if (sandcastle) {
    if (!stub.includes("data-handbook-removed=") || !stub.includes("已从手册移除") || !stub.includes(target)) {
      throw new Error(`Sandcastle 旧 URL 缺少移除说明：${oldUrl}`);
    }
  } else if (!stub.includes("data-handbook-redirect=") || !stub.includes(target)) {
    throw new Error(`旧 URL 缺少 stub：${oldUrl}`);
  }
  const livePath = target.split("#")[0];
  const liveRel = livePath.slice("/guides/aihero-handbook/".length);
  const live = await readFile(path.join(root, liveRel, "index.html"), "utf8").catch(() => "");
  if (!live || live.includes("data-handbook-redirect=") || live.includes("data-handbook-removed=")) {
    throw new Error(`新地址没有落到正文页：${target}`);
  }
  const heading = target.split("#")[1];
  if (heading && !live.includes(`id="${heading}"`)) {
    throw new Error(`新地址缺少标题：${target}`);
  }
}

async function assertLiveSearchHref(href, kind) {
  if (href.includes("/sandcastle/")) {
    throw new Error(`搜索索引仍指向 Sandcastle：${href}`);
  }
  const [pathname, heading] = href.split("#");
  if (pathname !== "/guides/aihero-handbook/" && !pathname.startsWith("/guides/aihero-handbook/docs/")) {
    throw new Error(`${kind}未指向文档地址：${href}`);
  }
  const rel = pathname.slice("/guides/aihero-handbook/".length);
  const html = await readFile(path.join(root, rel, "index.html"), "utf8").catch(() => "");
  if (!html || html.includes("data-handbook-redirect=") || html.includes("data-handbook-removed=")) {
    throw new Error(`搜索索引指向无效页面：${href}`);
  }
  if (heading && !html.includes(`id="${heading}"`)) {
    throw new Error(`搜索索引指向缺失标题：${href}`);
  }
}

const sections = JSON.parse(await readFile(path.join(root, "search-sections.json"), "utf8"));
for (const item of sections) await assertLiveSearchHref(item.href, "细索引");

const pageIndex = JSON.parse(
  home.match(/<script type="application\/json" id="site-search-index"[^>]*>(.*?)<\/script>/s)[1]
);
for (const item of pageIndex) await assertLiveSearchHref(item.href, "页面索引");

console.log(`AI Hero 专题快照校验通过：${pages} 个页面，${oldCount} 条旧 URL 映射`);
