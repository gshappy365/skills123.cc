import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { applyMarginBands, auditPublishedMarginBands } from "../scripts/margin-bands.mjs";
import { ideasIntoAiAgentsDeck } from "../scripts/ideas-into-ai-agents-visuals.mjs";

const site = fileURLToPath(new URL("../site/", import.meta.url));
const guide = path.join(site, "guides/ideas-into-ai-agents");
const prefix = "/guides/ideas-into-ai-agents/";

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

test("专题可从首页进入，并保留非商业译本声明", async () => {
  const home = await readFile(path.join(site, "index.html"), "utf8");
  const guides = JSON.parse(await readFile(path.join(site, "assets/data/guides.json"), "utf8"));
  const workbench = JSON.parse(await readFile(path.join(site, "assets/data/workbench.json"), "utf8"));
  const readme = await readFile(path.join(guide, "SOURCE-README.md"), "utf8");

  assert.ok(home.includes(`href="${prefix}"`));
  assert.match(home, /<small>17 个专题<\/small>/);
  const entry = guides.find((item) => item.id === "ideas-into-ai-agents");
  assert.equal(entry.href, prefix);
  assert.equal(entry.label, "整理与归档");
  assert.equal(entry.articleCount, 1);
  assert.equal(entry.topicCount, 1);
  assert.ok(
    workbench.layers
      .find((layer) => layer.id === "harness")
      .nodes.find((item) => item.id === "claude-code")
      .siteRefs.some((ref) => ref.type === "guide" && ref.id === "ideas-into-ai-agents")
  );
  assert.deepEqual(workbench.unmapped, []);
  assert.match(readme, /非商业中文译本/);
  assert.match(readme, /how-anthropics-engineers-turn-ideas-into-ai-agents/);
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
      /<link rel="canonical" href="https:\/\/skills123\.cc\/guides\/ideas-into-ai-agents\//,
      path.relative(site, page)
    );
    assert.ok(
      html.includes(`data-sections="${prefix}search-sections.json?v=${version}"`),
      `搜索索引未盖章：${path.relative(site, page)}`
    );
    assert.ok(html.includes('href="/"'));
    assert.ok(html.includes(`${prefix}images/01-build-loop.gif`));
    assert.ok(html.includes("本页目录"));

    for (const [, url] of html.matchAll(/(?:href|src|data-sections|poster)="(\/(?!\/)[^"#?]*)/g)) {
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
  assert.ok(sections.length >= 10);
  for (const item of sections) {
    assert.ok(item.href.startsWith(prefix), item.href);
  }
});

test("归档源码与校验清单逐字节一致", async () => {
  const root = fileURLToPath(new URL("../docs/ideas-into-ai-agents-source/", import.meta.url));
  const source = path.join(root, "source");
  const manifest = (await readFile(path.join(root, "source-sha256.txt"), "utf8")).trim().split("\n");
  const expected = new Set();
  for (const line of manifest) {
    const match = /^([a-f0-9]{64})  (.+)$/.exec(line);
    assert.ok(match, line);
    const [, hash, name] = match;
    expected.add(name);
    const bytes = await readFile(path.join(source, name));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash, name);
  }
  assert.ok(expected.has("index.html"));
  assert.ok(expected.has("translation.md"));
  assert.ok(expected.has("images/01-build-loop.gif"));
  await access(path.join(source, "translation.md"));
});

test("右侧边栏信息图谱保持 25 标题、正文逐字节一致与单一浅色 Kami 主题", async () => {
  const publishedHtml = await readFile(path.join(guide, "index.html"), "utf8");
  const sourceHtml = (
    await readFile(
      fileURLToPath(new URL("../docs/ideas-into-ai-agents-source/source/index.html", import.meta.url)),
      "utf8"
    )
  ).replaceAll('src="images/', `src="${prefix}images/`);
  const audit = auditPublishedMarginBands(publishedHtml, sourceHtml);
  assert.equal(audit.headingCount, 25);
  assert.equal(audit.headingsExactMatch, true);
  assert.equal(audit.cardHeadingsAbsent, true);
  assert.equal(audit.hiddenHeadingsAbsent, true);
  assert.equal(audit.proseByteExact, true);
  assert.equal(audit.hasDarkMode, false);
  assert.equal(audit.proseCssIntact, true);
  assert.ok(audit.tiers.S > 0 && audit.tiers.M > 0 && audit.tiers.L > 0);
  assert.equal(audit.tiers.S + audit.tiers.M + audit.tiers.L, 19);

  assert.equal(ideasIntoAiAgentsDeck.requireProseHash, true);
  const { report } = applyMarginBands(sourceHtml, ideasIntoAiAgentsDeck);
  assert.equal(report.bandCount, 19);
  for (const band of report.bands) {
    assert.deepEqual(band.ungroundedTokens.english, [], `${band.id} has ungrounded English tokens`);
  }
});
