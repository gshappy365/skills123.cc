import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { applyMarginBands, auditPublishedMarginBands } from "../scripts/margin-bands.mjs";
import { buildProseInnerAndToc } from "../scripts/build-rethinking-claude-code-best-practices.mjs";
import { rethinkingClaudeCodeDeck } from "../scripts/rethinking-claude-code-best-practices-visuals.mjs";

const site = fileURLToPath(new URL("../site/", import.meta.url));
const guide = path.join(site, "guides/rethinking-claude-code-best-practices");
const prefix = "/guides/rethinking-claude-code-best-practices/";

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

test("专题可从首页进入，已登记到 guides.json 与 workbench.json", async () => {
  const home = await readFile(path.join(site, "index.html"), "utf8");
  const guides = JSON.parse(await readFile(path.join(site, "assets/data/guides.json"), "utf8"));
  const workbench = JSON.parse(await readFile(path.join(site, "assets/data/workbench.json"), "utf8"));
  const readme = await readFile(path.join(guide, "SOURCE-README.md"), "utf8");

  assert.ok(home.includes(`href="${prefix}"`));
  assert.match(home, /<small>17 个专题<\/small>/);

  const entry = guides.find((item) => item.id === "rethinking-claude-code-best-practices");
  assert.ok(entry);
  assert.equal(entry.href, prefix);
  assert.equal(entry.label, "整理与归档");
  assert.equal(entry.articleCount, 1);

  assert.deepEqual(workbench.unmapped, []);
  assert.ok(
    workbench.layers
      .find((layer) => layer.id === "harness")
      .nodes.find((item) => item.id === "claude-code")
      .siteRefs.some((ref) => ref.type === "guide" && ref.id === "rethinking-claude-code-best-practices")
  );
  assert.match(readme, /https:\/\/claude\.dev\/blog\/rethinking-claude-code-best-practices/);
  assert.match(readme, /https:\/\/openartifacts\.net\/a\/fv9gtnyui6wy9vlwesa0/);
});

test("站内链接、动画脚本、canonical 与搜索索引都落在专题前缀下", async () => {
  const pages = await htmlFiles(guide);
  assert.equal(pages.length, 1);

  const sectionBytes = await readFile(path.join(guide, "search-sections.json"));
  const sectionVersion = createHash("sha256").update(sectionBytes).digest("hex").slice(0, 16);
  const animBytes = await readFile(path.join(guide, "animations.js"));
  const animVersion = createHash("sha256").update(animBytes).digest("hex").slice(0, 12);
  const broken = [];

  for (const page of pages) {
    const html = await readFile(page, "utf8");
    assert.match(
      html,
      /<link rel="canonical" href="https:\/\/skills123\.cc\/guides\/rethinking-claude-code-best-practices\//,
      path.relative(site, page)
    );
    assert.ok(
      html.includes(`data-sections="${prefix}search-sections.json?v=${sectionVersion}"`),
      `搜索索引未盖章：${path.relative(site, page)}`
    );
    assert.ok(
      html.includes(`src="${prefix}animations.js?v=${animVersion}"`),
      `动画脚本未盖章：${path.relative(site, page)}`
    );
    const animFigures = [...html.matchAll(/<figure class="anim-figure"/g)];
    assert.equal(animFigures.length, 12, "应完整保留 12 组交互矢量动画容器");
    assert.ok(html.includes('id="run-checks-in-a-hook"'));
    assert.ok(html.includes("本页目录"));

    for (const [, url] of html.matchAll(/(?:href|src|data-sections)="(\/(?!\/)[^"#?]*)/g)) {
      if (url === "/") continue;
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
  assert.equal(sections.length, 26);
  for (const item of sections) {
    assert.ok(item.href.startsWith(prefix), item.href);
  }
});

test("归档源码与校验清单逐字节一致", async () => {
  const root = fileURLToPath(
    new URL("../docs/rethinking-claude-code-best-practices-source/", import.meta.url)
  );
  const manifest = (await readFile(path.join(root, "source-sha256.txt"), "utf8")).trim().split("\n");
  const expected = new Set();
  for (const line of manifest) {
    const [hash, file] = line.split(/\s+/, 2);
    expected.add(file);
    const bytes = await readFile(path.join(root, file));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash, file);
  }
  assert.ok(expected.has("source/index.html"));
  assert.ok(expected.has("source/styles.css"));
  assert.ok(expected.has("source/animations.js"));
});

test("右侧边栏信息图谱保持 21 带、正文逐字节一致、proseHash 锁定与单一浅色 Kami 主题", async () => {
  const publishedHtml = await readFile(path.join(guide, "index.html"), "utf8");
  const sourceHtml = await readFile(
    fileURLToPath(
      new URL("../docs/rethinking-claude-code-best-practices-source/source/index.html", import.meta.url)
    ),
    "utf8"
  );
  const { proseInnerHtml } = buildProseInnerAndToc(sourceHtml);
  const sourceShellHtml = `<style></style><div class="prose">\n${proseInnerHtml}\n        </div>`;

  const audit = auditPublishedMarginBands(publishedHtml, sourceShellHtml);
  assert.equal(audit.headingsExactMatch, true);
  assert.equal(audit.cardHeadingsAbsent, true);
  assert.equal(audit.hiddenHeadingsAbsent, true);
  assert.equal(audit.proseByteExact, true);
  assert.equal(audit.hasDarkMode, false);
  assert.equal(audit.proseCssIntact, true);
  assert.ok(audit.tiers.S > 0 && audit.tiers.M > 0 && audit.tiers.L > 0);
  assert.equal(audit.tiers.S + audit.tiers.M + audit.tiers.L, 21);

  assert.equal(rethinkingClaudeCodeDeck.requireProseHash, true);
  const { report } = applyMarginBands(sourceShellHtml, rethinkingClaudeCodeDeck);
  assert.equal(report.bandCount, 21);
  for (const band of report.bands) {
    assert.deepEqual(band.ungroundedTokens.english, [], `${band.id} has ungrounded English tokens`);
  }
});
