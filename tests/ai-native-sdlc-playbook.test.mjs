import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { marked } from "marked";
import { applyMarginBands, auditPublishedMarginBands } from "../scripts/margin-bands.mjs";
import { aiNativeSdlcDeck } from "../scripts/ai-native-sdlc-playbook-visuals.mjs";

const site = fileURLToPath(new URL("../site/", import.meta.url));
const guide = path.join(site, "guides/ai-native-sdlc-playbook");
const prefix = "/guides/ai-native-sdlc-playbook/";

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) => {
        const name = path.join(dir, entry.name);
        return entry.isDirectory() ? htmlFiles(name) : entry.name.endsWith(".html") ? [name] : [];
      })
    )
  ).flat();
}

test("专题可从首页进入，并保留界面组件的许可声明", async () => {
  const home = await readFile(path.join(site, "index.html"), "utf8");
  const guides = JSON.parse(await readFile(path.join(site, "assets/data/guides.json"), "utf8"));
  const workbench = JSON.parse(await readFile(path.join(site, "assets/data/workbench.json"), "utf8"));
  const license = await readFile(path.join(guide, "xxd/LICENSE"), "utf8");
  const readme = await readFile(path.join(guide, "SOURCE-README.md"), "utf8");

  assert.ok(home.includes(`href="${prefix}"`));
  assert.match(home, /<small>15 个专题<\/small>/);
  const entry = guides.find((item) => item.id === "ai-native-sdlc-playbook");
  assert.equal(entry.href, prefix);
  assert.equal(entry.label, "整理与归档");
  assert.equal(entry.articleCount, 1);
  assert.equal(
    workbench.layers.find((layer) => layer.id === "composition").nodes.some((item) => item.id === "ai-native-sdlc"),
    false
  );
  assert.deepEqual(workbench.unmapped, []);
  assert.ok(
    workbench.layers
      .find((layer) => layer.id === "composition")
      .nodes.find((item) => item.id === "mattpocock-skills")
      .siteRefs.some((ref) => ref.type === "guide" && ref.id === "ai-native-sdlc-playbook")
  );
  assert.match(readme, /PolyForm Noncommercial|xxd\/LICENSE/);
  assert.match(license, /PolyForm Noncommercial License 1\.0\.0/);
});

test("站内链接、资源、canonical 与搜索索引都落在专题前缀下", async () => {
  const pages = await htmlFiles(guide);
  assert.equal(pages.length, 1);

  const sectionBytes = await readFile(path.join(guide, "search-sections.json"));
  const version = createHash("sha256").update(sectionBytes).digest("hex").slice(0, 16);
  const broken = [];

  for (const page of pages) {
    const html = await readFile(page, "utf8");
    assert.match(
      html,
      /<link rel="canonical" href="https:\/\/skills123\.cc\/guides\/ai-native-sdlc-playbook\//,
      path.relative(site, page)
    );
    assert.ok(
      html.includes(`data-sections="${prefix}search-sections.json?v=${version}"`),
      `搜索索引未盖章：${path.relative(site, page)}`
    );
    assert.match(html, /<video[\s\S]*src="\/guides\/ai-native-sdlc-playbook\/dotey-video-2\.mp4"/);
    assert.ok(html.includes('id="sd-s1"'));
    assert.ok(html.includes("本页目录"));

    for (const [, url] of html.matchAll(/(?:href|src|data-sections|poster)="(\/(?!\/)[^"#?]*)/g)) {
      if (url === "/") continue; // 返回 Skills123 主页
      if (!url.startsWith(prefix)) {
        broken.push(`${page}: ${url}`);
        continue;
      }
      const target = path.join(site, decodeURIComponent(url));
      try {
        await access(url.endsWith("/") ? path.join(target, "index.html") : target);
      } catch {
        broken.push(`${page}: ${url}`);
      }
    }
  }

  assert.deepEqual(broken, []);

  const sections = JSON.parse(sectionBytes.toString("utf8"));
  assert.ok(sections.length >= 10);
  for (const item of sections) {
    assert.ok(item.href.startsWith(prefix), item.href);
  }
});

test("归档源码与校验清单逐字节一致", async () => {
  const root = fileURLToPath(new URL("../docs/ai-native-sdlc-playbook-source/", import.meta.url));
  const source = path.join(root, "source");
  const manifest = (await readFile(path.join(root, "source-sha256.txt"), "utf8")).trim().split("\n");
  const expected = new Set();
  for (const line of manifest) {
    const [hash, file] = line.split(/\s+/, 2);
    expected.add(file);
    const bytes = await readFile(path.join(root, file));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash, file);
  }
  assert.ok(expected.has("source/translation.md"));
  await access(path.join(source, "translation.md"));
});

test("右侧边栏信息图谱保持 25 带、正文逐字节一致、proseHash 锁定与单一浅色 Kami 主题", async () => {
  const publishedHtml = await readFile(path.join(guide, "index.html"), "utf8");
  const md = await readFile(
    fileURLToPath(new URL("../docs/ai-native-sdlc-playbook-source/source/translation.md", import.meta.url)),
    "utf8"
  );
  const body = md.startsWith("---") ? md.slice(md.indexOf("\n---", 3) + 4).replace(/^\n+/, "") : md;
  marked.setOptions({ gfm: true, breaks: false });
  const rendered = marked.parse(body).replace(/^\s*<h1>[\s\S]*?<\/h1>\s*/i, "");
  const knownIds = {
    "写代码不再是瓶颈": "sd-c1",
    "实践打法": "sd-c2",
    "阶段一：规划（Plan）": "sd-s1",
    "阶段二：设计（Design）": "sd-s2",
    "阶段三：构建（Build）": "sd-s3",
    "阶段四：测试（Test）": "sd-s4",
    "阶段五：部署（Deploy）": "sd-s5",
    "阶段六：维护（Maintain）": "sd-s6",
    结语: "sd-c9",
  };
  const used = new Set();
  const bodyHtml = rendered.replace(/<h([234])>([\s\S]*?)<\/h\1>/g, (_, level, inner) => {
    const numLevel = Number(level);
    const text = inner.replace(/<[^>]+>/g, "").trim();
    const slug = text
      .replace(/[（(].*?[）)]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase()
      .slice(0, 48);
    let id = (numLevel <= 3 ? knownIds[text] : null) || slug || `sec-${used.size + 1}`;
    const base = id;
    let n = 2;
    while (used.has(id)) id = `${base}-${n++}`;
    used.add(id);
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  const sourceShellHtml = `<style></style><div class="xxd-prose prose">\n${bodyHtml}\n        </div>`;

  const audit = auditPublishedMarginBands(publishedHtml, sourceShellHtml);
  assert.equal(audit.headingsExactMatch, true);
  assert.equal(audit.cardHeadingsAbsent, true);
  assert.equal(audit.hiddenHeadingsAbsent, true);
  assert.equal(audit.proseByteExact, true);
  assert.equal(audit.hasDarkMode, false);
  assert.equal(audit.proseCssIntact, true);
  assert.ok(audit.tiers.S > 0 && audit.tiers.M > 0 && audit.tiers.L > 0);
  assert.equal(audit.tiers.S + audit.tiers.M + audit.tiers.L, 25);

  assert.equal(aiNativeSdlcDeck.requireProseHash, true);
  const { report } = applyMarginBands(sourceShellHtml, aiNativeSdlcDeck);
  assert.equal(report.bandCount, 25);
  for (const band of report.bands) {
    assert.deepEqual(band.ungroundedTokens.english, [], `${band.id} has ungrounded English tokens`);
  }
});
