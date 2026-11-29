// 一次性校正：正文里成对的教学标记（==重点==、++易错++）开闭类型不一致时，以开头的类型为准。
// 用法：node tools/fix-marks.mjs
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = "content/pages";
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith(".md") ? [join(dir, e.name)] : [],
  );
}

let changed = 0;
for (const file of walk(root)) {
  const lines = readFileSync(file, "utf8").split("\n");
  let inCode = false;
  let touched = 0;
  const out = lines.map((line, index) => {
    if (/^```/.test(line)) { inCode = !inCode; return line; }
    if (inCode) return line;
    // 行内代码里的 == / ++ 不算标记（比如 `a === b`）
    const segments = line.split(/(`[^`]*`)/g);
    let open = null;
    const fixed = segments.map((seg, i) => {
      if (i % 2 === 1) return seg;
      return seg.replace(/\+\+|==/g, (mark) => {
        if (open === null) { open = mark; return mark; }
        const closing = open;
        open = null;
        if (closing !== mark) touched++;
        return closing;
      });
    }).join("");
    if (open !== null) console.log(`${file}:${index + 1} 行末标记未闭合`);
    return fixed;
  });
  if (touched) {
    writeFileSync(file, out.join("\n"));
    changed += touched;
    console.log(`${file}: 修正 ${touched} 处`);
  }
}
console.log("共修正", changed, "处");
