import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const guideRoot = path.join(repoRoot, "site/guides/aihero-handbook");
const guideBase = "/guides/aihero-handbook/";

async function walkIndexHtml(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walkIndexHtml(full, out);
    else if (entry.name === "index.html") out.push(full);
  }
  return out;
}

async function walkHtml(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walkHtml(full, out);
    else if (entry.name.endsWith(".html")) out.push(full);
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

function textOf(html) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function firstSourceHeading(html) {
  const main = mainHtml(html);
  const match = main.match(/<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/i);
  if (!match) return { depth: "", id: "", text: "" };
  const idMatch = match[2].match(/\bid="([^"]*)"/i);
  return {
    depth: match[1],
    id: idMatch ? idMatch[1] : "",
    text: textOf(match[3]),
  };
}

function sourceUrl(html) {
  const block = html.match(/class="tu-src"[\s\S]*?href="([^"]+)"/);
  return block ? block[1] : "";
}

async function categorySlugs() {
  const slugs = [];
  for (const entry of await readdir(guideRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const children = await readdir(path.join(guideRoot, entry.name));
    if (children.includes("index.html")) slugs.push(entry.name);
  }
  return slugs.sort();
}

const pages = (await walkIndexHtml(guideRoot)).sort();
const htmlFiles = await walkHtml(guideRoot);
const categories = await categorySlugs();
const urls = [];
const articles = [];
const headingLines = [];
const sourceLines = [];
const firstHeadingLines = [];

for (const file of pages) {
  const url = urlFromFile(file);
  urls.push(url);
  if (url !== guideBase) articles.push(url);
  const html = await readFile(file, "utf8");
  const counts = headingCounts(mainHtml(html));
  headingLines.push(
    `headings\t${url}\th1=${counts.h1}\th2=${counts.h2}\th3=${counts.h3}\th4=${counts.h4}\th5=${counts.h5}\th6=${counts.h6}\ttotal=${counts.total}`
  );
  const source = sourceUrl(html);
  if (source) sourceLines.push(`source\t${url}\t${source}`);
  const first = firstSourceHeading(html);
  firstHeadingLines.push(
    `firstheading\t${url}\t${first.depth ? `h${first.depth}` : "none"}\t${first.id}\t${first.text}`
  );
}

urls.sort();
articles.sort();
headingLines.sort();
sourceLines.sort();
firstHeadingLines.sort();

const sidebarSource = path.join(guideRoot, "index.html");
const sidebarHtml = await readFile(sidebarSource, "utf8");
const navStart = sidebarHtml.indexOf('id="site-nav"');
const navHtml = navStart >= 0 ? sidebarHtml.slice(navStart) : sidebarHtml;
const sidebar = [
  ...navHtml.matchAll(
    /<a class="xxd-sidebar__item" href="(\/guides\/aihero-handbook\/[^"]*)"/g
  ),
].map((match) => match[1]);
const sidebarLines = [...new Set(sidebar)].sort().map((href) => `sidebar\t${href}`);

const lines = [
  `categoryCount\t${categories.length}`,
  `topicCount\t${categories.length}`,
  `indexHtmlCount\t${urls.length}`,
  `htmlCount\t${htmlFiles.length}`,
  `articleHrefCount\t${articles.length}`,
  `sidebarHrefCount\t${sidebarLines.length}`,
  ...categories.map((slug) => `category\t${slug}`),
  ...categories.map((slug) => `topic\t${slug}`),
  ...articles.map((href) => `article\t${href}`),
  ...urls.map((href) => `url\t${href}`),
  ...headingLines,
  ...sourceLines,
  ...firstHeadingLines,
  ...sidebarLines,
];

process.stdout.write(`${lines.join("\n")}\n`);
