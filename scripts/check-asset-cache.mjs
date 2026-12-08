import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ASSET = /\.(?:js|mjs|css|json|html|svg|png|webp|gif|jpg|jpeg|woff2?)$/;
const REF = /((?:\/|\.\.?\/)[^"'`\s?#]+)\?v=([A-Za-z0-9._-]+)/g;

export function cacheStamp(bytes) {
  return createHash("sha256").update(bytes).digest("hex").slice(0, 12);
}

async function collectFiles(siteRoot) {
  const files = [];
  async function walk(dir, skipGuides) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      if (skipGuides && entry.name === "guides") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(full, false);
      else if (/\.(?:html|js|mjs|css|json)$/.test(entry.name)) files.push(full);
    }
  }
  await walk(siteRoot, true);
  return files.sort();
}

function resolveTarget(siteRoot, fromFile, spec) {
  const target = spec.startsWith("/")
    ? path.join(siteRoot, spec.slice(1))
    : path.resolve(path.dirname(fromFile), spec);
  const relative = path.relative(siteRoot, target);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return null;
  return target;
}

function display(file) {
  return path.relative(process.cwd(), file).split(path.sep).join("/");
}

async function retarget(siteRoot, fromFile, text) {
  const failures = [];
  let out = "";
  let cursor = 0;
  for (const match of text.matchAll(REF)) {
    const spec = match[1];
    const got = match[2];
    const start = match.index;
    out += text.slice(cursor, start);
    const tokenStart = `${spec}?v=`;
    if (!ASSET.test(spec)) {
      out += match[0];
      cursor = start + match[0].length;
      continue;
    }
    const target = resolveTarget(siteRoot, fromFile, spec);
    if (!target) {
      failures.push(
        `${display(fromFile)} references ${spec}?v=${got}; that path leaves the site. Point it at a file inside the site.`
      );
      out += match[0];
      cursor = start + match[0].length;
      continue;
    }
    let bytes;
    try {
      bytes = await readFile(target);
    } catch {
      failures.push(
        `${display(fromFile)} references ${spec}?v=${got}; ${display(target)} is missing. Point ?v= at a file that exists.`
      );
      out += match[0];
      cursor = start + match[0].length;
      continue;
    }
    const expected = cacheStamp(bytes);
    if (got !== expected) {
      failures.push(
        `${display(fromFile)} references ${spec}?v=${got}; set ?v=${expected} (first 12 hex digits of the sha256 of ${display(target)})`
      );
    }
    out += `${tokenStart}${expected}`;
    cursor = start + match[0].length;
  }
  out += text.slice(cursor);
  return { text: out, failures };
}

export async function checkAssetCache(siteRoot) {
  const failures = [];
  for (const file of await collectFiles(siteRoot)) {
    const text = await readFile(file, "utf8");
    failures.push(...(await retarget(siteRoot, file, text)).failures);
  }
  return failures;
}

export async function rewriteAssetCache(siteRoot) {
  const files = await collectFiles(siteRoot);
  for (let pass = 1; pass <= 12; pass += 1) {
    let changed = 0;
    for (const file of files) {
      const text = await readFile(file, "utf8");
      const next = (await retarget(siteRoot, file, text)).text;
      if (next !== text) {
        await writeFile(file, next);
        changed += 1;
      }
    }
    if (changed === 0) return pass;
  }
  throw new Error("asset cache versions did not settle; a file's ?v= depends on its own bytes");
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  const siteRoot = path.resolve(process.argv[2] && !process.argv[2].startsWith("--")
    ? process.argv[2]
    : fileURLToPath(new URL("../site/", import.meta.url)));
  const write = process.argv.includes("--write");
  if (write) {
    const passes = await rewriteAssetCache(siteRoot);
    const failures = await checkAssetCache(siteRoot);
    if (failures.length) {
      console.error(failures.join("\n"));
      process.exit(1);
    }
    console.log(`asset cache versions settled in ${passes} pass(es)`);
  } else {
    const failures = await checkAssetCache(siteRoot);
    if (failures.length) {
      console.error(failures.join("\n"));
      process.exit(1);
    }
    console.log("asset cache versions match file bytes");
  }
}
