/* 本地预览：node server.mjs [端口]（默认 8765） */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.argv[2] || 8765);
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };

createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    // 部署时栏目挂在 /guides/baocut-handbook/ 前缀下；本地预览剥离同一前缀保持行为一致
    if (path.startsWith("/guides/baocut-handbook/")) path = path.slice("/guides/baocut-handbook".length) || "/";
    if (path.endsWith("/")) path += "index.html";
    const file = normalize(join(root, path));
    if (!file.startsWith(root)) throw new Error("outside root");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
  }
}).listen(port, () => console.log(`BaoCut 新手教程 → http://127.0.0.1:${port}/ 与 http://127.0.0.1:${port}/guides/baocut-handbook/`));
