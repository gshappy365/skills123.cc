/* 生成静态站点：node build.mjs
   内容模块在 pages/，产物（目录式 URL 的 HTML）写在本目录；
   部署目标是 skills123.cc 的 /guides/baocut-handbook/ 前缀（见 pages/shell.mjs 的 BASE）。 */
import { mkdirSync, writeFileSync, existsSync, statSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

import { renderPage, NAV, BASE } from "./pages/shell.mjs";
import { home } from "./pages/home.mjs";
import { startPages } from "./pages/start.mjs";
import { guidePages } from "./pages/guide.mjs";
import { howtoPages } from "./pages/howto.mjs";
import { wikiPages } from "./pages/wiki.mjs";
import { faqPages } from "./pages/faq.mjs";
import { referencePages } from "./pages/reference.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const pages = [home, ...startPages, ...guidePages, ...howtoPages, ...wikiPages, ...faqPages, ...referencePages];

/* 校验：路径唯一；侧栏引用的每个页面都存在 */
const seen = new Set();
for (const p of pages) {
  if (seen.has(p.path)) throw new Error("重复页面路径：" + p.path);
  seen.add(p.path);
}
const navPaths = NAV.flatMap((g) => [g.index, ...g.items.map((i) => i.path)].filter(Boolean));
for (const p of navPaths) {
  if (!seen.has(p)) throw new Error("侧栏引用了不存在的页面：" + p);
}

/* 全站搜索索引文件 + 版本戳（同 skills123 栏目惯例） */
const searchSections = pages.map((p) => ({
  label: p.searchTitle || p.title,
  hint: p.section || "开始",
  keywords: p.description || "",
  href: p.path === "index" ? BASE : BASE + p.path + "/",
}));
const sectionsBytes = Buffer.from(JSON.stringify(searchSections), "utf8");
const sectionsVersion = createHash("sha256").update(sectionsBytes).digest("hex").slice(0, 16);

let count = 0;
for (const p of pages) {
  const html = renderPage(p, pages, sectionsVersion);
  // 目录式 URL：'index' → index.html；其余每页 → <path>/index.html
  const outPath = p.path === "index" ? join(here, "index.html") : join(here, p.path, "index.html");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, "utf8");
  count++;
  console.log("  ✔", p.path, "→", outPath.slice(here.length + 1));
}
writeFileSync(join(here, "search-sections.json"), sectionsBytes, "utf8");
console.log("  ✔ search-sections.json (v" + sectionsVersion + ")");

console.log(`\n生成 ${count} 页（导航引用 ${navPaths.length} 个路径，全部存在）`);

/* 全站死链检查：站内绝对链接（BASE 前缀）都要指向真实文件 */
let bad = 0;
const resolveLocal = (href) => {
  if (!href.startsWith(BASE)) return null;
  const rel = href.slice(BASE.length).split("#")[0].split("?")[0];
  const dir = normalize(join(here, rel));
  return existsSync(dir) && statSync(dir).isFile()
    ? dir
    : existsSync(join(dir, "index.html"))
      ? join(dir, "index.html")
      : null;
};
for (const p of pages) {
  const html = renderPage(p, pages, sectionsVersion);
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const href = m[1];
    if (href.startsWith("http") || href.startsWith("#") || href.startsWith("data:")) continue;
    if (href === "/") continue; // 宿主站首页（← Skills123）
    const target = resolveLocal(href);
    if (!target) {
      bad++;
      console.error(`  ✗ 死链：${p.path} → ${href}`);
    }
  }
}
console.log(bad ? `\n发现 ${bad} 个死链！` : "全站链接检查通过");
