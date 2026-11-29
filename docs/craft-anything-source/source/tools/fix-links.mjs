// 校正正文里的站内链接：以 content/site-index.json 的 href 为准。
// 源目录名带序号前缀（8-safety），页面 URL 没有（/guide/safety/）；写错前缀或漏尾斜杠都在这里修。
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = "content/pages";
const index = JSON.parse(readFileSync("content/site-index.json", "utf8"));
const valid = new Set(index.pages.map((p) => p.href.replace(/\/$/, "")));

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith(".md") ? [join(dir, e.name)] : [],
  );
}

/** /guide/8-safety → /guide/safety（逐段去掉序号前缀）；找不到就原样返回。 */
function normalize(pathPart) {
  const bare = pathPart.replace(/\/$/, "");
  if (valid.has(bare)) return bare;
  const stripped = bare
    .split("/")
    .map((s) => s.replace(/^\d+-/, ""))
    .join("/");
  if (valid.has(stripped)) return stripped;
  return null;
}

const missing = new Map();
let fixed = 0;
for (const file of walk(root)) {
  const src = readFileSync(file, "utf8");
  const fix = (m, url) => {
    const [pathPart, frag] = url.split("#");
    const target = normalize(pathPart);
    if (target === null) {
      missing.set(pathPart, (missing.get(pathPart) || 0) + 1);
      return url;
    }
    return target + "/" + (frag ? "#" + frag : "");
  };
  // Markdown 链接 ](/path) 与正文里手写的 HTML 链接 href="/path"
  const out = src
    .replace(/\]\((\/[^\s)]*)\)/g, (m, url) => "](" + fix(m, url) + ")")
    .replace(/href="(\/[^\s"#]*)"/g, (m, url) => `href="${fix(m, url)}"`);
  if (out !== src) {
    writeFileSync(file, out);
    fixed++;
  }
}
console.log("files fixed:", fixed);
console.log("missing targets:", missing.size ? [...missing].map(([k, n]) => `${k} x${n}`).join(", ") : "none");
if (missing.size) process.exit(1);
