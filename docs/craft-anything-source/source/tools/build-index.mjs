// 由 content/pages/**/*.md 的 frontmatter 生成 content/site-index.json。
// 用法：node tools/build-index.mjs（npm run build 会先跑它）
//
// 每个栏目对应 content/pages/<栏目>/ 目录：
//   - <栏目>/index.md 是栏目首页，href 为 /<栏目>
//   - 其余子目录各有一篇 index.md，href 为 /<栏目>/<子目录>
// frontmatter 字段：title、description 必填；nav_title、group、nav_order 选填。
//   nav_order 缺省时按目录名排序（所以目录名用 1-xxx、2-xxx）。
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PAGES_DIR = join(ROOT, "content", "pages");

// 栏目的顺序、名称与首页文案。faq 只有一页，就是栏目首页本身。
const CATEGORIES = [
  { id: "start", label: "新手入门", order: 1, nav: "新手入门",
    title: "新手入门：三课，20 分钟", desc: "不会写代码也能顺着走完的三课：它能帮你什么、怎么装上、第一次重建怎么确认成功。" },
  { id: "guide", label: "完整教程", order: 2, nav: "完整教程",
    title: "完整教程：九步把它真正用起来", desc: "从它是什么，到准备、安装、连接编码代理、两种模式、四个阶段、项目文件夹、MCP 与安全。" },
  { id: "howto", label: "How-to 实操", order: 3, nav: "How-to 实操",
    title: "How-to：一篇只讲一件事", desc: "上手、找证据、接代理、出问题，四组十三篇，每篇给可照抄的命令。" },
  { id: "wiki", label: "术语表", order: 4, nav: "术语表",
    title: "术语表：一句话、一个比方、一个误区", desc: "目标、证据、置信度、覆盖率、证据台账、未知项、净室、深度、轮次、项目文件夹。" },
  { id: "faq", label: "常见问题", order: 5, nav: "常见问题",
    title: "常见问题", desc: "要钱吗、合法吗、安全吗、支持哪些代理和平台、和逆向工具有什么不同。" },
  { id: "reference", label: "站点资料", order: 6, nav: "站点资料",
    title: "站点资料：全景图、坑、速查", desc: "概念全景图、10 个常见的坑、命令与设置速查、适合谁、关于本站。" },
];

function readPage(file) {
  const raw = readFileSync(file, "utf8");
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!match) throw new Error(`${file}: 缺少 frontmatter`);
  const front = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = /^([a-z_]+):\s*(.*)$/.exec(line);
    if (!m) continue;
    let value = m[2].trim();
    if (/^".*"$/.test(value)) value = JSON.parse(value);
    else if (/^'.*'$/.test(value)) value = value.slice(1, -1);
    front[m[1]] = value;
  }
  for (const key of ["title", "description"]) {
    if (!front[key]) throw new Error(`${file}: frontmatter 缺少 ${key}`);
  }
  const body = raw.slice(match[0].length);
  // 搜索用的纯文本：去掉代码块、HTML 标签和全部教学标记（[[词|解释]] 只留词）
  const plain = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$1")
    .replace(/[`*_>#|=+-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = plain.replace(/[，。；：、！？「」（）》]/g, " ").split(" ").filter(Boolean).length;
  return { front, plain, readingMinutes: Math.max(1, Math.round(plain.length / 350) || words) };
}

mkdirSync(join(ROOT, "content"), { recursive: true });
const pages = [];
const categories = [];

for (const cat of CATEGORIES) {
  const dir = join(PAGES_DIR, cat.id);
  const home = readPage(join(dir, "index.md"));
  const subs = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => ({ slug: entry.name, file: join(dir, entry.name, "index.md") }))
    .filter((entry) => statSync(entry.file).isFile())
    .sort((a, b) => a.slug.localeCompare(b.slug, "en"));

  const toRecord = (slug, entry, navOrder) => {
    const rel = `/content/pages/${cat.id}/${slug ? `${slug}/` : ""}index.md`;
    return {
      href: `/${cat.id}${slug ? `/${slug.replace(/^\d+-/, "")}` : ""}`,
      file: rel,
      title: entry.front.title,
      nav_title: entry.front.nav_title || entry.front.title,
      description: entry.front.description,
      excerpt: entry.front.description,
      category: cat.id,
      category_label: cat.label,
      reading_minutes: entry.readingMinutes,
      nav_order: navOrder,
      search_text: entry.plain.slice(0, 700),
      group: entry.front.group || "",
    };
  };

  pages.push(toRecord("", home, 0));
  subs.forEach((entry, i) => pages.push(toRecord(entry.slug, readPage(entry.file), i + 1)));
  categories.push({ id: cat.id, label: cat.label, order: cat.order, count: subs.length + 1 });
}

pages.sort((a, b) => {
  const ca = CATEGORIES.find((c) => c.id === a.category).order;
  const cb = CATEGORIES.find((c) => c.id === b.category).order;
  return ca - cb || a.nav_order - b.nav_order;
});

// 不写生成时间：同样的正文必须生成逐字节相同的索引，归档清单才能逐字节核对。
const index = { page_count: pages.length, categories, pages };
writeFileSync(join(ROOT, "content", "site-index.json"), JSON.stringify(index));
console.log(`site-index.json: ${pages.length} 页，${categories.length} 个栏目`);
