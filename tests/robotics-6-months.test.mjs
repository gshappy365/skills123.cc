import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { applyMarginBands, auditPublishedMarginBands } from "../scripts/margin-bands.mjs";
import { buildProseAndToc } from "../scripts/build-robotics-6-months.mjs";
import { roboticsDeck } from "../scripts/robotics-6-months-visuals.mjs";

const site = fileURLToPath(new URL("../site/", import.meta.url));
const guide = path.join(site, "guides/robotics-6-months");
const prefix = "/guides/robotics-6-months/";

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

  const entry = guides.find((item) => item.id === "robotics-6-months");
  assert.ok(entry);
  assert.equal(entry.href, prefix);
  assert.equal(entry.label, "整理与归档");
  assert.equal(entry.articleCount, 1);

  assert.deepEqual(workbench.unmapped, []);
  assert.ok(
    workbench.layers
      .find((layer) => layer.id === "business")
      .nodes.find((item) => item.id === "cad")
      .siteRefs.some((ref) => ref.type === "guide" && ref.id === "robotics-6-months")
  );
  assert.match(readme, /https:\/\/mp\.weixin\.qq\.com\/s\/Riy5I5sHP01rckoaTaXISA/);
});

test("站内链接、canonical 与搜索索引都落在专题前缀下", async () => {
  const pages = await htmlFiles(guide);
  assert.equal(pages.length, 1);

  const sectionBytes = await readFile(path.join(guide, "search-sections.json"));
  const sectionVersion = createHash("sha256").update(sectionBytes).digest("hex").slice(0, 16);
  const broken = [];

  for (const page of pages) {
    const html = await readFile(page, "utf8");
    assert.match(
      html,
      /<link rel="canonical" href="https:\/\/skills123\.cc\/guides\/robotics-6-months\//,
      path.relative(site, page)
    );
    assert.ok(
      html.includes(`data-sections="${prefix}search-sections.json?v=${sectionVersion}"`),
      `搜索索引未盖章：${path.relative(site, page)}`
    );
    assert.ok(html.includes('id="m4-ros2-distro"'));
    assert.ok(html.includes("本页目录"));
    assert.equal([...html.matchAll(/<button\b[^>]*\bdata-copy\b/g)].length, 11);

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
  assert.equal(sections.length, 77);
  for (const item of sections) {
    assert.ok(item.href.startsWith(prefix), item.href);
  }
});

test("归档源码与校验清单逐字节一致", async () => {
  const root = fileURLToPath(new URL("../docs/robotics-6-months-source/", import.meta.url));
  const manifest = (await readFile(path.join(root, "source-sha256.txt"), "utf8")).trim().split("\n");
  assert.equal(manifest.length, 1);
  const [hash, file] = manifest[0].split(/\s+/, 2);
  assert.equal(file, "source/如何在6个月内成为机器人工程师_原文.md");
  const bytes = await readFile(path.join(root, file));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), hash, file);
});

test("右侧边栏信息图谱保持 49 带、正文逐字节一致、proseHash 锁定与单一浅色 Kami 主题", async () => {
  const publishedHtml = await readFile(path.join(guide, "index.html"), "utf8");
  const sourceMd = await readFile(
    fileURLToPath(
      new URL("../docs/robotics-6-months-source/source/如何在6个月内成为机器人工程师_原文.md", import.meta.url)
    ),
    "utf8"
  );
  const { proseInnerHtml } = buildProseAndToc(sourceMd);
  const sourceShellHtml = `<style></style><div class="prose">\n${proseInnerHtml}\n        </div>`;

  const audit = auditPublishedMarginBands(publishedHtml, sourceShellHtml);
  assert.equal(audit.headingsExactMatch, true);
  assert.equal(audit.cardHeadingsAbsent, true);
  assert.equal(audit.hiddenHeadingsAbsent, true);
  assert.equal(audit.proseByteExact, true);
  assert.equal(audit.hasDarkMode, false);
  assert.equal(audit.proseCssIntact, true);
  assert.ok(audit.tiers.S > 0 && audit.tiers.M > 0 && audit.tiers.L > 0);
  assert.equal(audit.tiers.S + audit.tiers.M + audit.tiers.L, 49);

  assert.equal(roboticsDeck.requireProseHash, true);
  const { report } = applyMarginBands(sourceShellHtml, roboticsDeck);
  assert.equal(report.bandCount, 49);
  for (const band of report.bands) {
    assert.deepEqual(band.ungroundedTokens.english, [], `${band.id} has ungrounded English tokens`);
  }
});
