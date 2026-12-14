import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("site/guides/shopify-handbook");
const required = [
  "index.html",
  "404.html",
  "search-sections.json",
  "redirects.json",
  "docs/index.html",
  "site.css",
  "site-shopify.css",
  "xxd/xxd.css",
];

for (const file of required) {
  await access(path.join(root, file)).catch(() => {
    throw new Error(`Shopify 专题快照缺少 ${file}`);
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
if (oldCount < 203) {
  throw new Error(`Shopify 专题旧 URL 映射不足：${oldCount}`);
}
if (pages < oldCount) {
  throw new Error(`Shopify 专题页数少于旧 URL 映射：${pages} < ${oldCount}`);
}

const home = await readFile(path.join(root, "index.html"), "utf8");
if (home.includes("data-handbook-redirect=")) {
  throw new Error("手册首页应直接发布文档壳，不能写成 stub");
}

for (const oldUrl of Object.keys(redirects)) {
  if (oldUrl === "/guides/shopify-handbook/") continue;
  const rel = oldUrl.slice("/guides/shopify-handbook/".length);
  const stubFile = path.join(root, rel, "index.html");
  const stub = await readFile(stubFile, "utf8").catch(() => "");
  if (!stub.includes("data-handbook-redirect=")) {
    throw new Error(`旧 URL 缺少 stub：${oldUrl}`);
  }
}

const sections = JSON.parse(await readFile(path.join(root, "search-sections.json"), "utf8"));
for (const item of sections) {
  const [pathname, heading] = item.href.split("#");
  const rel = pathname.slice("/guides/shopify-handbook/".length);
  const file = path.join(root, rel, "index.html");
  const html = await readFile(file, "utf8").catch(() => "");
  if (!html || html.includes("data-handbook-redirect=")) {
    throw new Error(`搜索索引指向无效页面：${item.href}`);
  }
  if (heading && !html.includes(`id="${heading}"`)) {
    throw new Error(`搜索索引指向缺失标题：${item.href}`);
  }
}

console.log(`Shopify 专题快照校验通过：${pages} 个页面，${oldCount} 条旧 URL 映射`);
