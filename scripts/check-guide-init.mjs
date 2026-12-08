import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BROKEN_INIT = /X\.init\(document\);\s*sync\(\)/;

export async function guideInitFailures(root) {
  const failures = [];
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (entry.name.endsWith(".html")) {
        const html = await readFile(full, "utf8");
        if (BROKEN_INIT.test(html)) {
          const where = path.relative(process.cwd(), full).split(path.sep).join("/");
          failures.push(
            `${where}: remove the standalone sync() after X.init(document). sync is not defined, so search and the mobile menu never start. Call only X.init(document).`
          );
        }
      }
    }
  }
  await walk(root);
  return failures;
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  const root = path.resolve(process.argv[2] ?? fileURLToPath(new URL("../site/guides/", import.meta.url)));
  const failures = await guideInitFailures(root);
  if (failures.length) {
    console.error(failures.join("\n"));
    process.exit(1);
  }
  console.log(`guide pages call only X.init(document) under ${root}`);
}
