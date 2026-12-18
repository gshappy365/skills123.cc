#!/usr/bin/env node
/**
 * Build /guides/ai-native-sdlc-playbook/ from the Chinese translation markdown.
 * Shell: slim xxd (left TOC, no right column) + local open video.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path, { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { applyMarginBands } from "./margin-bands.mjs";
import { aiNativeSdlcDeck } from "./ai-native-sdlc-playbook-visuals.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC =
  process.env.AI_NATIVE_SDLC_MD ||
  join(ROOT, "docs/ai-native-sdlc-playbook-source/source/translation.md");
const OUT = join(ROOT, "site/guides/ai-native-sdlc-playbook");
const PREFIX = "/guides/ai-native-sdlc-playbook/";

const KNOWN_IDS = {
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

function stripFrontmatter(raw) {
  if (!raw.startsWith("---")) return { meta: {}, body: raw };
  const end = raw.indexOf("\n---", 3);
  if (end < 0) return { meta: {}, body: raw };
  const fm = raw.slice(3, end).trim();
  const body = raw.slice(end + 4).replace(/^\n+/, "");
  const meta = {};
  for (const line of fm.split("\n")) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (!m) continue;
    meta[m[1]] = m[2].replace(/^"|"$/g, "");
  }
  return { meta, body };
}

function slugify(text) {
  return text
    .replace(/[（(].*?[）)]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase()
    .slice(0, 48);
}

function escapeHtml(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function assignHeadingIds(html) {
  const toc = [];
  const used = new Set();
  const out = html.replace(/<h([234])>([\s\S]*?)<\/h\1>/g, (_, level, inner) => {
    const numLevel = Number(level);
    const text = inner.replace(/<[^>]+>/g, "").trim();
    let id = (numLevel <= 3 ? KNOWN_IDS[text] : null) || slugify(text) || `sec-${used.size + 1}`;
    let base = id;
    let n = 2;
    while (used.has(id)) id = `${base}-${n++}`;
    used.add(id);
    if (numLevel <= 3) {
      toc.push({ level: numLevel, id, text });
    }
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  return { html: out, toc };
}

function renderLeftTocNav(toc) {
  return toc
    .map((t) => {
      const cls =
        t.level === 3
          ? "xxd-sidebar__item site-nav__sub toc-h3"
          : "xxd-sidebar__item";
      return `<a class="${cls}" href="#${t.id}" data-spy-link><span>${escapeHtml(t.text)}</span></a>`;
    })
    .join("\n              ");
}

function sharedScripts(sectionsVersion) {
  return `<script type="application/json" id="site-search-index" data-opts="${escapeHtml(
    JSON.stringify({ placeholder: "搜章节……", empty: "没找到，换个词试试" })
  )}" data-sections="${PREFIX}search-sections.json?v=${sectionsVersion}">[{"label":"AI 原生软件开发生命周期实战手册","hint":"首页","keywords":"AI native SDLC Anthropic Claude","href":"${PREFIX}"}]</script>
<script>
(() => {
  const T = window.XxdTheme, X = window.Xxd;
  if (!T || !X) return;
  const pop = document.getElementById("site-look-pop");
  if (pop) X.mountAppearance(pop, JSON.parse(pop.dataset.opts || "{}"));
  X.init(document);
  const idx = document.getElementById("site-search-index");
  const pages = JSON.parse(idx.textContent);
  const items = pages.map((p) => ({ label: p.label, hint: p.hint, keywords: p.keywords, run: () => { location.href = p.href; } }));
  const opts = JSON.parse(idx.dataset.opts);
  const btn = document.getElementById("site-search");
  if (btn) {
    btn.addEventListener("click", () => X.openCommandPalette({ items, ...opts }));
    X.bindCommandPalette(items, opts);
    let sections = null;
    const loadSections = () => {
      if (sections) return;
      sections = fetch(idx.dataset.sections).then((r) => (r.ok ? r.json() : [])).then((list) => {
        for (const p of list) items.push({ label: p.label, hint: p.hint, keywords: p.keywords, run: () => { location.href = p.href; } });
      }).catch(() => { sections = null; });
    };
    btn.addEventListener("pointerenter", loadSections);
    btn.addEventListener("focus", loadSections);
    addEventListener("keydown", (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") loadSections(); }, true);
    (window.requestIdleCallback || ((f) => setTimeout(f, 1500)))(loadSections);
  }
  const nav = document.getElementById("site-nav");
  const scrim = document.getElementById("site-nav-scrim");
  const menu = document.getElementById("site-menu");
  if (!nav || !scrim || !menu) return;
  const toggle = (on) => {
    nav.toggleAttribute("data-open", on);
    scrim.toggleAttribute("data-open", on);
    menu.setAttribute("aria-expanded", String(on));
  };
  menu.addEventListener("click", () => toggle(!nav.hasAttribute("data-open")));
  scrim.addEventListener("click", () => toggle(false));
  nav.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.hasAttribute("data-open")) {
      e.preventDefault();
      toggle(false);
    }
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest?.("a") && nav.hasAttribute("data-open")) toggle(false);
  });
})();
</script>`;
}

function page({ title, description, bodyHtml, toc, sectionsVersion }) {
  const leftToc = renderLeftTocNav(toc);
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} · Skills123</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="https://skills123.cc${PREFIX}">
  <link rel="icon" href="${PREFIX}favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Skills123">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="https://skills123.cc${PREFIX}">
  <style>@layer theme, base, xxd, components, utilities, site;</style>
  <script src="${PREFIX}xxd/boot.js" data-key="ai-native-sdlc-playbook" data-default-theme="light" data-lock-theme="light"></script>
  <link rel="stylesheet" href="${PREFIX}xxd/xxd.css">
  <link rel="stylesheet" href="${PREFIX}site.css">
  <link rel="stylesheet" href="${PREFIX}site-playbook.css">
  <script src="${PREFIX}xxd/icons.js"></script>
  <script src="${PREFIX}xxd/xxd.js"></script>
  <style>
    :root {
      --nav-w: 248px;
      --read: 760px;
      --top-h: 56px;
      --site-nav-w: 248px;
      --site-read: 760px;
    }
    html, body { background: var(--bg); color: var(--ink); }
    .site-top {
      max-width: none;
      padding: 0 24px;
      grid-template-columns: var(--nav-w) minmax(0, 1fr) auto;
      background: color-mix(in srgb, var(--bg) 94%, transparent);
      border-bottom: 1px solid var(--line);
    }
    .site-top > .site-brand { margin-inline-start: 0; }
    .site-top__end > .site-search { max-width: var(--read); margin-inline: 0; }
    .site-top__end > .site-tools { margin-inline: 12px 0; }
    @media (min-width: 821px) {
      .site-body {
        max-width: none !important;
        margin-inline: 0 !important;
        justify-content: start !important;
        grid-template-columns: var(--nav-w) minmax(0, 1fr) !important;
      }
      .site-nav { border-right: 1px solid var(--line); background: var(--bg); }
    }
    @media (max-width: 820px) {
      .site-top { display: flex; padding: 0 12px; gap: 8px; }
      .site-top > .site-top__spacer { display: block; }
      .site-top__end { display: flex; align-items: center; gap: 8px; }
      .site-body { display: block !important; max-width: none !important; }
      .site-main { padding: 20px 16px 96px !important; }
    }
    .doc { max-width: var(--read); }
    .xxd-prose.prose { max-width: none !important; }
    .band-aside { overflow-wrap: anywhere; }
    .tu-crumb, .tu-doc__head, .playbook-embed, .site-foot { max-width: var(--read); }
    .prose img { display: block; max-width: 100%; height: auto; border-radius: 8px; }
    .prose pre { overflow-x: auto; max-width: 100%; }
    .prose table { display: block; overflow-x: auto; max-width: 100%; }
    .site-nav .toc-h3{padding-left:1.35rem;opacity:.88;font-size:.92em}
    .site-nav [data-spy] a.is-active,
    .site-nav a.is-active{background:color-mix(in srgb, var(--brand) 10%, transparent);color:var(--brand)}
    .site-up{
      display:inline-flex;align-items:center;height:28px;padding:0 8px;
      border:1px solid var(--line-strong, var(--line));border-radius:6px;
      color:var(--muted);font-size:12px;font-weight:500;text-decoration:none;white-space:nowrap;
    }
    .site-up:hover{border-color:var(--brand-line, var(--line-strong));color:var(--brand, var(--ink))}
    .playbook-embed{
      margin:0 0 1.5rem;padding:0;border:1px solid var(--line-strong, var(--line));border-radius:12px;overflow:hidden;
      background:var(--paper);
    }
    .playbook-embed__caption{
      display:flex;flex-wrap:wrap;gap:.5rem 1rem;align-items:center;justify-content:space-between;
      padding:.65rem .9rem;font-size:.86rem;color:var(--muted);border-bottom:1px solid var(--line);
    }
    .playbook-embed__caption a{color:inherit}
    .playbook-embed__video{
      display:block;width:100%;aspect-ratio:16/9;background:#000;vertical-align:middle;
    }
  </style>
</head>
<body class="xxd-page">
  <a class="xxd-sr-only-focusable" href="#main">跳到正文</a>
  <header class="xxd-topbar site-top">
    <button class="xxd-btn site-menu" data-variant="ghost" data-icon-only aria-label="打开目录" id="site-menu" aria-controls="site-nav" aria-expanded="false"><i data-xxd-icon="Menu" data-size="18"></i></button>
    <a class="xxd-logo site-brand" href="${PREFIX}"><svg class="site-mark" viewBox="0 0 20 20" aria-hidden="true"><rect class="site-mark__bg" width="20" height="20" rx="4.5"></rect><path class="site-mark__prompt" d="M5.4 10.6l3.1 3.2 6-7.4" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg><span class="site-brand__name">AI 原生 SDLC 手册</span></a>
    <span class="site-top__spacer"></span>
    <div class="site-top__end">
      <button class="site-search" id="site-search" type="button" aria-label="搜索"><i data-xxd-icon="Search" data-size="16"></i><span>搜索章节</span><kbd class="xxd-kbd">⌘K</kbd></button>
      <div class="site-tools">
        <a class="site-up" href="/" aria-label="返回 Skills123 主页">← Skills123</a>
        <a class="xxd-btn" data-size="sm" data-variant="ghost" href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook" target="_blank" rel="noreferrer" aria-label="英文原文" data-tooltip="英文原文" data-tooltip-placement="bottom-end"><i data-xxd-icon="ArrowUpRight" data-size="16"></i></a>
      </div>
    </div>
  </header>
  <div class="site-body">
    <nav class="xxd-sidebar site-nav" id="site-nav" aria-label="本页目录">
      <div class="xxd-sidebar__body">
        <section class="xxd-sidebar__group">
          <h2 class="xxd-sidebar__label">开始</h2>
          <a class="xxd-sidebar__item" href="${PREFIX}" aria-current="page"><span>全文</span></a>
          <a class="xxd-sidebar__item" href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook" target="_blank" rel="noreferrer"><span>英文原文 ↗</span></a>
        </section>
        <section class="xxd-sidebar__group">
          <h2 class="xxd-sidebar__label">本页目录</h2>
          <div data-spy>
              ${leftToc}
          </div>
        </section>
      </div>
    </nav>
    <main id="main" class="site-main main">
      <article class="tu-doc doc">
        <nav class="tu-crumb" aria-label="面包屑">
          <a href="/">Skills123</a><i data-xxd-icon="ChevronRight" data-size="13"></i><span>专题知识库</span><i data-xxd-icon="ChevronRight" data-size="13"></i><span>AI 原生 SDLC</span>
        </nav>
        <header class="tu-doc__head">
          <div class="tu-doc__eyebrow"><span class="tu-badge">整理与归档</span><span>Anthropic · 中文译本</span></div>
          <h1>${escapeHtml(title)}</h1>
          <p class="tu-doc__desc">${escapeHtml(description)}</p>
        </header>
        <figure class="playbook-embed" aria-label="相关视频">
          <figcaption class="playbook-embed__caption">
            <span>开篇视频（页内可点播，对应 X video/2）</span>
            <a href="https://x.com/dotey/status/2129327785533444505/video/2" target="_blank" rel="noreferrer">来源 ↗</a>
          </figcaption>
          <video
            class="playbook-embed__video"
            controls
            playsinline
            preload="metadata"
            poster="${PREFIX}dotey-video-2.jpg"
            controlslist="nodownload"
          >
            <source src="${PREFIX}dotey-video-2.mp4" type="video/mp4">
            你的浏览器不支持 HTML5 视频播放。
          </video>
        </figure>
        <div class="xxd-prose prose">
${bodyHtml}
        </div>
      </article>
      <footer class="site-foot"><p>非官方中文整理 · 原文 Louis Claxton / Anthropic · <a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook" target="_blank" rel="noreferrer">英文原文</a> · 界面骨架沿用 xxd-ui-kit</p></footer>
    </main>
  </div>
  <div class="site-nav-scrim" id="site-nav-scrim"></div>
  ${sharedScripts(sectionsVersion)}
</body>
</html>
`;
}

function parseCliArgs(argv) {
  let auditFactsDir = null;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--audit-facts") {
      const next = argv[i + 1];
      if (next && !next.startsWith("--")) {
        auditFactsDir = path.resolve(next);
        i += 1;
      } else {
        auditFactsDir = "/tmp/margin-fact-audit";
      }
    } else if (arg.startsWith("--audit-facts=")) {
      const val = arg.slice("--audit-facts=".length).trim();
      auditFactsDir = path.resolve(val || "/tmp/margin-fact-audit");
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }
  return { auditFactsDir };
}

async function writeFactAudit(auditFactsDir, guideId, report) {
  await mkdir(auditFactsDir, { recursive: true });
  const bands = report.bands.map((band, idx) => ({
    index: idx + 1,
    id: band.id,
    tier: band.tier,
    startId: band.startId,
    proseHash: band.proseHash,
    proseText: band.proseText,
    imgAlts: band.imgAlts,
    cardText: band.cardText,
    ungroundedTokens: band.ungroundedTokens,
  }));
  const outPath = path.join(auditFactsDir, `${guideId}.json`);
  await writeFile(outPath, `${JSON.stringify({ guideId, bandCount: bands.length, bands }, null, 2)}\n`);
  const englishCount = bands.reduce((sum, b) => sum + b.ungroundedTokens.english.length, 0);
  const numberCount = bands.reduce((sum, b) => sum + b.ungroundedTokens.numbers.length, 0);
  console.log(
    `  fact-audit: ${outPath} (ungrounded english=${englishCount}, numbers=${numberCount})`
  );
  for (const band of bands) {
    if (band.ungroundedTokens.english.length > 0 || band.ungroundedTokens.numbers.length > 0) {
      console.log(
        `    [${band.index} ${band.id}] english=${JSON.stringify(band.ungroundedTokens.english)} numbers=${JSON.stringify(band.ungroundedTokens.numbers)}`
      );
    }
  }
}

const cli = parseCliArgs(process.argv.slice(2));
const raw = await readFile(SRC, "utf8");
const { meta, body } = stripFrontmatter(raw);
marked.setOptions({ gfm: true, breaks: false });
let rendered = marked.parse(body);
rendered = rendered.replace(/^\s*<h1>[\s\S]*?<\/h1>\s*/i, "");
const { html: bodyHtml, toc } = assignHeadingIds(rendered);

const title = "AI 原生软件开发生命周期实战手册";
const description =
  meta.description ||
  "Anthropic 出品的 AI 原生软件开发生命周期分阶段实战手册：规划、设计、构建、测试、部署与维护。";

const sections = toc.map((t) => ({
  label: t.level === 3 ? `${title} › ${t.text}` : t.text,
  hint: t.level === 3 ? "小节" : "章节",
  keywords: t.text,
  href: `${PREFIX}#${t.id}`,
}));
const sectionsJson = `${JSON.stringify(sections)}\n`;
const sectionsVersion = createHash("sha256").update(sectionsJson).digest("hex").slice(0, 16);

const rawPageHtml = page({ title, description, bodyHtml, toc, sectionsVersion });
const { html: finalHtml, report } = applyMarginBands(rawPageHtml, aiNativeSdlcDeck);

await mkdir(OUT, { recursive: true });
await writeFile(join(OUT, "search-sections.json"), sectionsJson);
await writeFile(join(OUT, "index.html"), finalHtml);

const sourceReadme = `# AI 原生 SDLC 实战手册（中文译本）

- 稳定 id：\`ai-native-sdlc-playbook\`
- 永久路由：\`/guides/ai-native-sdlc-playbook/\`
- 原文：https://claude.com/resources/articles/the-ai-native-sdlc-playbook （Louis Claxton / Anthropic）
- 中文译本源：\`docs/ai-native-sdlc-playbook-source/source/translation.md\`
- 页面壳：精简 xxd 壳 + Kami 羊皮纸右侧章节信息图带（248px 左目录 + 760px 正文 + S/M/L 右栏信息图，1320px 以下自动降级内联）；界面组件见 \`xxd/LICENSE\`（PolyForm Noncommercial）
- 开篇视频：X \`dotey/status/2129327785533444505/video/2\` 的本地 720p 快照（页内 \`<video controls>\`）
- 重建：\`node scripts/build-ai-native-sdlc-playbook.mjs\`（默认读取归档译本，或设 \`AI_NATIVE_SDLC_MD\`）
`;
await writeFile(join(OUT, "SOURCE-README.md"), sourceReadme);

console.log(`Wrote ${PREFIX}`);
console.log(`TOC ${toc.length}; search-sections ${sections.length}; v=${sectionsVersion}`);
console.log(
  `  margin-bands: ${report.bandCount} bands, S=${report.tiers.S} M=${report.tiers.M} L=${report.tiers.L}, lightOnly=${report.lightOnlyApplied}`
);
if (cli.auditFactsDir) {
  await writeFactAudit(cli.auditFactsDir, aiNativeSdlcDeck.id, report);
}
