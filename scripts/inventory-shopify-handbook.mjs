import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const guideRoot = path.join(repoRoot, "site/guides/shopify-handbook");
const guideBase = "/guides/shopify-handbook/";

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

function mainHtml(html) {
  const start = html.search(/<main\b/i);
  const end = html.toLowerCase().lastIndexOf("</main>");
  if (start >= 0 && end > start) return html.slice(start, end);
  return html;
}

function headingCounts(html) {
  const counts = { h1: 0, h2: 0, h3: 0, h4: 0, h5: 0, h6: 0 };
  for (const match of html.matchAll(/<h([1-6])\b/gi)) {
    counts[`h${match[1]}`] += 1;
  }
  counts.total = counts.h1 + counts.h2 + counts.h3 + counts.h4 + counts.h5 + counts.h6;
  return counts;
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

const pages = (await walkIndexHtml(guideRoot)).sort();
const topics = await topicSlugs();
const urls = [];
const articles = [];
const headingLines = [];

for (const file of pages) {
  const url = urlFromFile(file);
  urls.push(url);
  if (url !== guideBase) articles.push(url);
  const html = await readFile(file, "utf8");
  const counts = headingCounts(mainHtml(html));
  headingLines.push(
    `headings\t${url}\th1=${counts.h1}\th2=${counts.h2}\th3=${counts.h3}\th4=${counts.h4}\th5=${counts.h5}\th6=${counts.h6}\ttotal=${counts.total}`
  );
}

urls.sort();
articles.sort();
headingLines.sort();

const sidebarSource = path.join(guideRoot, "docs/themes/index.html");
const sidebarHtml = await readFile(sidebarSource, "utf8");
const sidebar = [
  ...sidebarHtml.matchAll(
    /<a class="xxd-sidebar__item" href="(\/guides\/shopify-handbook\/docs\/[^"]+)"/g
  ),
].map((match) => match[1]);
const sidebarLines = [...new Set(sidebar)].sort().map((href) => `sidebar\t${href}`);

const lines = [
  `topicCount\t${topics.length}`,
  `indexHtmlCount\t${urls.length}`,
  `articleHrefCount\t${articles.length}`,
  ...topics.map((slug) => `topic\t${slug}`),
  ...articles.map((href) => `article\t${href}`),
  ...urls.map((href) => `url\t${href}`),
  ...headingLines,
  ...sidebarLines,
];

process.stdout.write(`${lines.join("\n")}\n`);
