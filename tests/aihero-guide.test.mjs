import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const site = fileURLToPath(new URL("../site/", import.meta.url));
const guide = path.join(site, "guides/aihero-handbook");
const prefix = "/guides/aihero-handbook/";

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => {
    const name = path.join(dir, entry.name);
    return entry.isDirectory() ? htmlFiles(name) : entry.name.endsWith(".html") ? [name] : [];
  }))).flat();
}

test("专题可从首页进入，版权说明与 UI Kit 许可齐备", async (t) => {
  const home = await readFile(path.join(site, "index.html"), "utf8");
  const guides = JSON.parse(await readFile(path.join(site, "assets/data/guides.json"), "utf8"));
  const license = await readFile(path.join(guide, "xxd/LICENSE"), "utf8");
  const readme = await readFile(path.join(guide, "SOURCE-README.md"), "utf8");

  assert.ok(home.includes(`href="${prefix}"`));
  assert.match(home, /<small>15 个专题<\/small>/);
  const entry = guides.find((item) => item.id === "aihero-handbook");
  assert.equal(entry.href, prefix);
  assert.equal(entry.articleCount, 210);
  assert.equal(entry.topicCount, 6);
  // 内容版权：抓取自 aihero.dev，版权归原作者，非商业存档
  assert.match(readme, /aihero\.dev/);
  assert.match(readme, /Matt Pocock/);
  assert.match(readme, /非商业/);
  assert.match(license, /PolyForm Noncommercial License 1\.0\.0/);
  await t.diagnostic("内容版权归 Matt Pocock / AI Hero，商用前必须重新评估");
});

test("站内链接、资源、canonical 与搜索索引都落在专题前缀下", async () => {
  const pages = await htmlFiles(guide);
  assert.ok(pages.length > 218);

  const sectionBytes = await readFile(path.join(guide, "search-sections.json"));
  const version = createHash("sha256").update(sectionBytes).digest("hex").slice(0, 16);
  const broken = [];

  for (const page of pages) {
    const html = await readFile(page, "utf8");
    assert.match(
      html,
      /<link rel="canonical" href="https:\/\/skills123\.cc\/guides\/aihero-handbook\//,
      path.relative(site, page)
    );
    assert.ok(
      html.includes(`data-sections="${prefix}search-sections.json?v=${version}"`),
      `搜索索引未盖章：${path.relative(site, page)}`
    );

    for (const [, url] of html.matchAll(/(?:href|src|data-sections)="(\/(?!\/)[^"#?]*)/g)) {
      const rel = url.replace(prefix, "").split(/[?#]/)[0];
      if (url.startsWith(prefix)) {
        const target = path.join(guide, rel);
        try {
          await access(target);
        } catch {
          try {
            await access(path.join(target, "index.html"));
          } catch {
            broken.push(`${path.relative(site, page)} → ${url}`);
          }
        }
      } else {
        const hostTarget = path.join(site, url.split(/[?#]/)[0]);
        try {
          await access(hostTarget);
        } catch {
          try {
            await access(path.join(hostTarget, "index.html"));
          } catch {
            broken.push(`${path.relative(site, page)} → ${url}`);
          }
        }
      }
    }
  }
  assert.deepEqual(broken, []);
});

test("每个内容页都带来源声明与原站链接", async () => {
  const pages = await htmlFiles(guide);
  let withSource = 0;
  for (const page of pages) {
    const html = await readFile(page, "utf8");
    if (html.includes("xxd-prose")) {
      assert.ok(
        html.includes("aihero.dev") || html.includes("skills123.cc/guides/aihero-handbook/"),
        `正文页缺少来源信息：${path.relative(site, page)}`
      );
      if (html.includes("版权归 Matt Pocock")) withSource++;
    }
  }
  // Live docs copies keep the source line. Sandcastle pages are removal pages.
  // Retired merge docs URLs are stubs. The about page keeps its copyright notice
  // in the body and has no 原文 line.
  assert.equal(withSource, 191);
});

test("旧手册地址都有 stub 目标，新地址都能落到文件", async () => {
  const redirects = JSON.parse(await readFile(path.join(guide, "redirects.json"), "utf8"));
  assert.equal(Object.keys(redirects).length, 216);
  for (const [oldUrl, target] of Object.entries(redirects)) {
    const stub = await readFile(path.join(guide, oldUrl.slice(prefix.length), "index.html"), "utf8");
    assert.ok(stub.includes(target), oldUrl);
    if (oldUrl.startsWith(`${prefix}sandcastle/`)) {
      assert.match(stub, /data-handbook-removed=/);
      assert.match(stub, /已从手册移除/);
    } else {
      assert.match(stub, /data-handbook-redirect=/);
    }
    await access(path.join(guide, target.split("#")[0].slice(prefix.length), "index.html"));
  }
  const home = await readFile(path.join(guide, "index.html"), "utf8");
  assert.doesNotMatch(home, /data-handbook-redirect=/);
  assert.match(home, /id="site-nav"/);
});

test("同任务合并后，旧源地址 stub 指向合并页和标题", async () => {
  const merges = [
    {
      source: "https://www.aihero.dev/skills/skills-changelog-v13-implement-spec-pr-retro-and-glossary-md",
      oldUrl: `${prefix}skills/changelog-v13-implement-spec-pr-retro-and-glossary-md/`,
      target: `${prefix}docs/skills/changelog-v13-implement-spec-pr-retro-and-glossary-md/`,
      heading: "sec-1",
    },
    {
      source: "https://www.aihero.dev/skills-changelog-v13-implement-spec-pr-retro-and-glossary-md",
      oldUrl: `${prefix}skills/changelog-changelog-v13-implement-spec-pr-retro-and-glossary-md/`,
      target: `${prefix}docs/skills/changelog-v13-implement-spec-pr-retro-and-glossary-md/`,
      heading: "sec-1",
    },
    {
      source: "https://www.aihero.dev/skills/skills-changelog-ubiquitous-language-grill-with-docs",
      oldUrl: `${prefix}skills/changelog-ubiquitous-language-grill-with-docs/`,
      target: `${prefix}docs/skills/changelog-ubiquitous-language-grill-with-docs/`,
      heading: "sec-1",
    },
    {
      source: "https://www.aihero.dev/skills-changelog-ubiquitous-language-grill-with-docs",
      oldUrl: `${prefix}skills/changelog-changelog-ubiquitous-language-grill-with-docs/`,
      target: `${prefix}docs/skills/changelog-ubiquitous-language-grill-with-docs/`,
      heading: "sec-1",
    },
    {
      source: "https://www.aihero.dev/skills-grill-with-docs",
      oldUrl: `${prefix}skills/grill-with-docs/`,
      target: `${prefix}docs/skills/grill-with-docs/`,
      heading: "none",
    },
    {
      source: "https://www.aihero.dev/grill-with-docs",
      oldUrl: `${prefix}articles/grill-with-docs/`,
      target: `${prefix}docs/skills/grill-with-docs/`,
      heading: "none",
    },
  ];
  for (const row of merges) {
    const stub = await readFile(path.join(guide, row.oldUrl.slice(prefix.length), "index.html"), "utf8");
    const named = row.heading === "none" ? row.target : `${row.target}#${row.heading}`;
    assert.ok(stub.includes(named), row.source);
    assert.match(stub, /data-handbook-redirect=/);
    if (row.heading !== "none") assert.ok(stub.includes(row.heading), row.source);
    const live = await readFile(path.join(guide, row.target.slice(prefix.length), "index.html"), "utf8");
    assert.ok(live.includes(row.source), row.source);
    if (row.heading !== "none") assert.ok(live.includes(`id="${row.heading}"`), row.target);
  }
  const home = await readFile(path.join(guide, "index.html"), "utf8");
  const nav = home.match(/<nav class="xxd-sidebar[\s\S]*?<\/nav>/)[0];
  assert.equal(nav.split(`${prefix}docs/skills/changelog-v13-implement-spec-pr-retro-and-glossary-md/`).length - 1, 1);
  assert.equal(nav.split(`${prefix}docs/skills/grill-with-docs/`).length - 1, 1);
  assert.equal(nav.includes(`${prefix}docs/articles/grill-with-docs/`), false);
  const dict = await readFile(path.join(guide, "docs/dictionary/agent/index.html"), "utf8");
  const article = await readFile(path.join(guide, "docs/articles/what-is-an-agent/index.html"), "utf8");
  assert.match(dict, /<h1[^>]*>智能体（Agent）<\/h1>/);
  assert.match(article, /<h1[^>]*>什么是智能体（Agent）？<\/h1>/);
  const viral = await readFile(path.join(guide, "docs/articles/my-grill-me-skill-has-gone-viral/index.html"), "utf8");
  assert.doesNotMatch(viral, /data-handbook-redirect=/);
  assert.match(viral, /我的/);
});
