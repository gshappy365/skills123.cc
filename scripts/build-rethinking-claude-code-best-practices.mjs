#!/usr/bin/env node
/**
 * Build /guides/rethinking-claude-code-best-practices/ from the archived Open Artifacts snapshot.
 * Preserves all 12 interactive Chinese SVG animations & copyable prompt/code blocks while applying
 * the Kami parchment light-only margin-band infographic layout via scripts/margin-bands.mjs.
 */
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path, { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { applyMarginBands } from "./margin-bands.mjs";
import { rethinkingClaudeCodeDeck } from "./rethinking-claude-code-best-practices-visuals.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_DIR = join(ROOT, "docs/rethinking-claude-code-best-practices-source/source");
const OUT = join(ROOT, "site/guides/rethinking-claude-code-best-practices");
const PREFIX = "/guides/rethinking-claude-code-best-practices/";
const SOURCE_BLOG_URL = "https://claude.dev/blog/rethinking-claude-code-best-practices";
const SOURCE_ARTIFACT_URL = "https://openartifacts.net/a/fv9gtnyui6wy9vlwesa0";

const H3_IDS = {
  "了解 Auto mode 的边界": "auto-mode-boundaries",
  "清理旧的允许规则（allow rules）": "clean-old-allow-rules",
  "告诉 Auto mode 你信任什么": "tell-auto-mode-trust",
  "决定哪些事值得写规则": "decide-deny-rules",
  "限制命令能碰到的范围": "sandbox-scope-config",
  "配置云端环境": "cloud-env-setup",
  "启动云端会话": "cloud-launch",
  "限制哪些东西能离开机器": "cloud-outbound-limits",
  "先写验收测试": "write-acceptance-tests",
  "让 Claude 自己跑起你的应用": "verify-run-app",
  "保护你的检查文件": "protect-check-files",
  "告诉审查者什么最重要": "tell-reviewer-priorities",
  "按风险决定人工审多少": "risk-tiered-review",
  "确认云端线程继承了哪些配置": "cloud-thread-inheritance",
};

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

function extractSectionsAndMeta(sourceHtml) {
  const headerMatch = /<header class="article-header">([\s\S]*?)<\/header>/i.exec(sourceHtml);
  const articleHeaderHtml = headerMatch ? headerMatch[1].trim() : "";

  const footerMatch = /<footer class="article-footer">([\s\S]*?)<\/footer>/i.exec(sourceHtml);
  const articleFooterHtml = footerMatch ? footerMatch[1].trim() : "";

  const sections = [];
  const secRe = /<section\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/gi;
  for (const m of sourceHtml.matchAll(secRe)) {
    const id = m[1];
    let inner = m[2].replace(/<footer class="article-footer">[\s\S]*?<\/footer>/i, "").trim();
    sections.push({ id, inner });
  }
  if (sections.length !== 12) {
    throw new Error(`Expected 12 <section> blocks in source HTML, found ${sections.length}`);
  }
  return { articleHeaderHtml, articleFooterHtml, sections };
}

export function buildProseInnerAndToc(sourceHtml) {
  const { articleHeaderHtml, articleFooterHtml, sections } = extractSectionsAndMeta(sourceHtml);
  const toc = [];
  const usedIds = new Set();
  const proseChunks = [];

  for (const sec of sections) {
    if (sec.id === "intro") {
      usedIds.add("intro");
      toc.push({ level: 2, id: "intro", text: "引子：最佳实践的转移", part: null });
      const withAnchor = sec.inner.replace(/<p>/i, '<p id="intro">');
      proseChunks.push(withAnchor);
      continue;
    }

    let partLabel = null;
    let body = sec.inner.replace(
      /<span class="part-badge">([\s\S]*?)<\/span>\s*/i,
      (_, label) => {
        partLabel = stripTags(label);
        return "";
      }
    );

    let h2Assigned = false;
    body = body.replace(/<h2>([\s\S]*?)<\/h2>/i, (_, inner) => {
      h2Assigned = true;
      const text = stripTags(inner);
      usedIds.add(sec.id);
      toc.push({ level: 2, id: sec.id, text, part: partLabel });
      const partAttr = partLabel ? ` data-part="${escapeHtml(partLabel)}"` : "";
      return `<h2 id="${escapeHtml(sec.id)}"${partAttr}>${inner}</h2>`;
    });
    if (!h2Assigned) {
      throw new Error(`Section "${sec.id}" missing <h2> heading`);
    }

    body = body.replace(/<h3>([\s\S]*?)<\/h3>/gi, (_, inner) => {
      const text = stripTags(inner);
      let id = H3_IDS[text];
      if (!id) {
        throw new Error(`Unmapped <h3> heading "${text}" in section "${sec.id}"`);
      }
      if (usedIds.has(id)) {
        throw new Error(`Duplicate <h3> id "${id}"`);
      }
      usedIds.add(id);
      toc.push({ level: 3, id, text, part: null });
      return `<h3 id="${escapeHtml(id)}">${inner}</h3>`;
    });

    proseChunks.push(body);
  }

  return {
    articleHeaderHtml,
    articleFooterHtml,
    proseInnerHtml: proseChunks
      .join("\n")
      .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, (block) => block.replace(/<(?![a-zA-Z/!])/g, "&lt;")),
    toc,
  };
}

function renderTocHtml(toc) {
  const out = [];
  for (const item of toc) {
    if (item.part) {
      out.push(`<div class="nav-part">${escapeHtml(item.part)}</div>`);
    }
    const cls = item.level === 3 ? "nav-item nav-sub" : "nav-item";
    out.push(
      `<a class="${cls}" href="#${escapeHtml(item.id)}" data-spy-link><span>${escapeHtml(item.text)}</span></a>`
    );
  }
  return out.join("\n            ");
}

function renderPageHtml({
  title,
  description,
  articleHeaderHtml,
  articleFooterHtml,
  proseInnerHtml,
  toc,
  sectionsVersion,
  animVersion,
}) {
  const canonical = `https://skills123.cc${PREFIX}`;
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} · Skills123</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Skills123">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <style>
    :root {
      color-scheme: light;
      --bg: #f5f4ed;
      --paper: #faf9f5;
      --wash: #ebe9e0;
      --ink: #111111;
      --muted: #6d6b67;
      --line: #e8e6dc;
      --line-strong: #d4d1c4;
      --brand: #1a7f37;
      --brand-soft: color-mix(in srgb, var(--brand) 9%, var(--bg));
      --brand-line: color-mix(in srgb, var(--brand) 26%, var(--line));
      --bg-elev: #faf9f5;
      --bg-soft: #ebe9e0;
      --bg-code: #181816;
      --bg-anim: #141413;
      --fg: #111111;
      --fg-muted: #5c5952;
      --fg-subtle: #6d6b67;
      --border: #e8e6dc;
      --border-strong: #d4d1c4;
      --accent: #1a7f37;
      --accent-soft: color-mix(in srgb, #1a7f37 9%, #f5f4ed);
      --accent-text: #14632b;
      --prompt-bg: #faf9f5;
      --prompt-border: #d4d1c4;
      --green: #1a7f37;
      --nav-w: 248px;
      --read: 760px;
      --top-h: 56px;
      --radius: 10px;
      --radius-sm: 6px;
      --shadow: 0 1px 2px color-mix(in srgb, #111 4%, transparent);
      --read-serif: "Source Han Serif SC", "Source Han Serif CN", "Noto Serif CJK SC", "Noto Serif SC", "Songti SC", "STSong", "SimSun", "Iowan Old Style", Georgia, serif;
      --font-sans: ui-sans-serif, system-ui, "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", sans-serif;
      --font-mono: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, monospace;
    }
    *, *::before, *::after { box-sizing: border-box; }
    html { scroll-behavior: smooth; scroll-padding-top: calc(var(--top-h) + 16px); }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: var(--read-serif);
      font-size: 16px;
      line-height: 1.85;
      -webkit-font-smoothing: antialiased;
    }
    a { color: var(--brand); text-underline-offset: 3px; }
    .progress-bar {
      position: fixed;
      top: 0;
      left: 0;
      height: 2px;
      width: 0%;
      background: var(--brand);
      z-index: 100;
      transition: width 0.1s linear;
    }
    .top {
      position: sticky;
      top: 0;
      z-index: 40;
      height: var(--top-h);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 0 20px;
      background: color-mix(in srgb, var(--bg) 94%, transparent);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--line);
      font-family: var(--font-sans);
    }
    .top-start, .top-end { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .menu-btn {
      display: none;
      width: 34px;
      height: 34px;
      border: 1px solid var(--line-strong);
      border-radius: 8px;
      background: var(--paper);
      color: var(--ink);
      cursor: pointer;
      font-size: 16px;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      color: var(--ink);
      text-decoration: none;
      font: 700 14px/1 var(--font-sans);
      white-space: nowrap;
    }
    .brand-mark {
      width: 22px;
      height: 22px;
      border-radius: 6px;
      background: var(--brand);
      color: #fff;
      display: inline-grid;
      place-items: center;
      font-size: 12px;
      font-weight: 700;
    }
    .search-btn {
      display: inline-flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      min-width: 210px;
      height: 34px;
      padding: 0 11px;
      border: 1px solid var(--line-strong);
      border-radius: 8px;
      background: var(--paper);
      color: var(--muted);
      font: 500 13px/1 var(--font-sans);
      cursor: pointer;
    }
    .search-btn:hover { border-color: var(--brand-line); color: var(--ink); }
    .search-btn kbd {
      font: 600 11px/1 var(--font-mono);
      padding: 2px 5px;
      border-radius: 4px;
      border: 1px solid var(--line-strong);
      background: var(--bg);
      color: var(--muted);
    }
    .site-up, .ghost {
      display: inline-flex;
      align-items: center;
      height: 32px;
      padding: 0 10px;
      border: 1px solid var(--line-strong);
      border-radius: 8px;
      color: var(--ink);
      text-decoration: none;
      font: 600 13px/1 var(--font-sans);
      white-space: nowrap;
      background: var(--paper);
    }
    .site-up:hover, .ghost:hover { border-color: var(--brand-line); color: var(--brand); }
    .shell {
      display: grid;
      grid-template-columns: var(--nav-w) minmax(0, 1fr);
      min-height: calc(100vh - var(--top-h));
    }
    .side {
      position: sticky;
      top: var(--top-h);
      height: calc(100vh - var(--top-h));
      overflow-y: auto;
      padding: 18px 14px 48px;
      border-right: 1px solid var(--line);
      background: var(--bg);
      font-family: var(--font-sans);
    }
    .side-group { margin-bottom: 18px; }
    .side-label {
      margin: 0 0 8px 8px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .nav-part {
      margin: 12px 0 4px 8px;
      font: 700 11px/1.3 var(--font-mono);
      color: var(--muted);
      letter-spacing: 0.04em;
    }
    .nav-item {
      display: block;
      padding: 5px 8px;
      border-radius: 6px;
      color: var(--ink);
      text-decoration: none;
      font-size: 13px;
      line-height: 1.45;
      border-left: 2px solid transparent;
    }
    .nav-item:hover { background: var(--wash); }
    .nav-sub { padding-left: 18px; font-size: 12.5px; color: var(--muted); }
    .nav-item.is-active {
      background: var(--brand-soft);
      border-left-color: var(--brand);
      color: var(--brand);
      font-weight: 600;
    }
    .main { min-width: 0; padding: 28px 40px 120px; }
    .doc { max-width: var(--read); }
    .crumb {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 14px;
      font: 500 12px/1.4 var(--font-sans);
      color: var(--muted);
    }
    .crumb a { color: var(--muted); text-decoration: none; }
    .crumb a:hover { color: var(--brand); }
    .head {
      margin-bottom: 28px;
      padding-bottom: 22px;
      border-bottom: 1px solid var(--line);
    }
    .head .eyebrow {
      display: inline-flex;
      align-items: center;
      padding: 2px 9px;
      border-radius: 999px;
      border: 1px solid var(--brand-line);
      background: var(--brand-soft);
      color: var(--brand);
      font: 600 12px/1.4 var(--font-sans);
      margin-bottom: 12px;
    }
    .head h1 {
      margin: 0 0 12px;
      font-family: var(--font-sans);
      font-size: clamp(26px, 3vw, 34px);
      line-height: 1.25;
      letter-spacing: -0.02em;
      color: var(--ink);
    }
    .head .subtitle {
      margin: 0 0 16px;
      font-size: 16px;
      line-height: 1.7;
      color: var(--muted);
    }
    .head .meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 18px;
      font: 400 13px/1.5 var(--font-sans);
      color: var(--muted);
    }
    .head .source-note {
      margin: 12px 0 0;
      font: 400 13px/1.6 var(--font-sans);
      color: var(--muted);
    }
    .prose {
      font-family: var(--read-serif);
      font-size: 16px;
      line-height: 1.85;
      font-weight: 400;
    }
    .prose :is(h2, h3, h4) {
      font-family: ui-sans-serif, system-ui, "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", sans-serif;
      color: var(--ink);
      letter-spacing: 0;
      text-wrap: balance;
    }
    .prose h2 {
      margin: 2.2em 0 .7em;
      padding-bottom: .28em;
      font-size: 24px;
      font-weight: 700;
      line-height: 1.35;
      background-image: linear-gradient(var(--brand), var(--brand));
      background-repeat: no-repeat;
      background-position: left bottom;
      background-size: 1.6em 2px;
    }
    .prose h2[data-part]::before {
      content: attr(data-part);
      display: block;
      width: fit-content;
      margin-bottom: 8px;
      padding: 2px 9px;
      border-radius: 999px;
      border: 1px solid var(--brand-line);
      background: var(--brand-soft);
      color: var(--brand);
      font: 600 11.5px/1.35 var(--font-mono);
    }
    .prose h3 {
      margin: 1.7em 0 .5em;
      font-size: 20px;
      font-weight: 700;
      line-height: 1.4;
    }
    .prose h4 {
      margin: 1.35em 0 .4em;
      font-size: 18px;
      font-weight: 600;
      line-height: 1.45;
    }
    .prose p { margin: 0 0 1em; }
    .prose ul, .prose ol { margin: 0 0 1.1em; padding-left: 1.45em; }
    .prose li { margin-bottom: 0.45em; }
    .prose code {
      font-family: var(--font-mono);
      font-size: 0.87em;
      background: var(--wash);
      padding: 0.12em 0.36em;
      border-radius: 4px;
      border: 1px solid var(--line-strong);
      word-break: break-word;
    }
    .prose .callout {
      background: var(--paper);
      border: 1px solid var(--line-strong);
      border-left: 3px solid var(--brand);
      border-radius: 8px;
      padding: 13px 16px;
      margin: 18px 0;
      font-size: 15px;
    }
    .prose .callout.warn { border-left-color: #b4690e; }
    .prose .callout-label { font-family: var(--font-sans); font-weight: 700; color: var(--ink); margin-right: 6px; }
    .prose .callout p:last-child, .prose .callout ul:last-child { margin-bottom: 0; }
    .prose .action-box {
      background: var(--wash);
      border: 1px solid var(--line-strong);
      border-radius: 10px;
      padding: 16px 18px;
      margin: 20px 0;
    }
    .prose .action-box h4 { margin-top: 0; font-size: 16px; }
    .prose .action-box ol:last-child, .prose .action-box ul:last-child { margin-bottom: 0; }
    .prose .table-wrap {
      width: 100%;
      overflow-x: auto;
      margin: 18px 0 22px;
      border: 1px solid var(--line-strong);
      border-radius: 8px;
      background: var(--paper);
    }
    .prose table {
      width: 100%;
      border-collapse: collapse;
      font-family: var(--font-sans);
      font-size: 13.5px;
      line-height: 1.55;
      min-width: 440px;
    }
    .prose th, .prose td {
      text-align: left;
      padding: 9px 12px;
      border-bottom: 1px solid var(--line);
      vertical-align: top;
    }
    .prose tr:last-child td { border-bottom: none; }
    .prose th { background: var(--wash); font-weight: 600; color: var(--ink); white-space: nowrap; }
    .prose .code-block {
      margin: 18px 0 22px;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid var(--line-strong);
      background: #181816;
      color: #e9e6de;
    }
    .prose .code-block.prompt-block {
      background: var(--paper);
      color: var(--ink);
      border-color: var(--brand-line);
    }
    .prose .code-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 7px 12px;
      font-family: var(--font-mono);
      font-size: 11px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      background: rgba(255, 255, 255, 0.06);
      color: #b7b2a6;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .prose .prompt-block .code-header {
      background: var(--brand-soft);
      color: var(--brand);
      border-bottom-color: var(--brand-line);
    }
    .prose .copy-btn {
      appearance: none;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: transparent;
      color: inherit;
      font-family: var(--font-sans);
      font-size: 11px;
      padding: 2px 9px;
      border-radius: 4px;
      cursor: pointer;
    }
    .prose .prompt-block .copy-btn { border-color: var(--brand-line); }
    .prose .code-block pre {
      margin: 0;
      padding: 14px 16px;
      overflow-x: auto;
      font-family: var(--font-mono);
      font-size: 13px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .prose .code-block.is-code pre { white-space: pre; word-break: normal; }
    .prose .anim-figure {
      margin: 24px 0;
      background: #141413;
      border: 1px solid #2b2a26;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.14);
    }
    .prose .anim-stage {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9.2;
      background: #141413;
      overflow: hidden;
    }
    .prose .anim-stage svg { width: 100%; height: 100%; display: block; }
    .prose .anim-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 9px 14px;
      background: #1d1c1a;
      border-top: 1px solid #2d2c28;
      color: #b7b2a6;
      font: 400 12px/1.4 var(--font-sans);
    }
    .prose .anim-meta { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .prose .anim-num {
      font-family: var(--font-mono);
      font-size: 11px;
      color: #d97757;
      background: rgba(217, 119, 87, 0.15);
      padding: 1px 6px;
      border-radius: 4px;
      flex-shrink: 0;
    }
    .prose .anim-desc { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .prose .anim-controls { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
    .prose .anim-btn {
      appearance: none;
      border: 1px solid #3c3a35;
      background: #272623;
      color: #e9e6de;
      font-family: var(--font-sans);
      font-size: 12px;
      padding: 3px 10px;
      border-radius: 5px;
      cursor: pointer;
    }
    .prose .anim-btn:hover { background: #35332e; border-color: #5b5851; }
    .anim-svg text { font-family: var(--font-sans); user-select: none; }
    .anim-svg .mono { font-family: var(--font-mono); }
    .band-aside { overflow-wrap: anywhere; }
    .article-footer {
      max-width: var(--read);
      margin-top: 40px;
      padding-top: 18px;
      border-top: 1px solid var(--line);
      font: 400 14px/1.7 var(--font-sans);
      color: var(--muted);
    }
    .foot {
      max-width: var(--read);
      margin-top: 24px;
      padding-top: 16px;
      border-top: 1px solid var(--line);
      font: 400 12.5px/1.6 var(--font-sans);
      color: var(--muted);
    }
    .scrim {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 45;
      background: rgba(17, 17, 17, 0.36);
    }
    .palette {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 80;
      background: rgba(17, 17, 17, 0.42);
      padding: 12vh 16px 24px;
      align-items: flex-start;
      justify-content: center;
      font-family: var(--font-sans);
    }
    .palette[data-open] { display: flex; }
    .palette-box {
      width: min(560px, 100%);
      background: var(--paper);
      border: 1px solid var(--line-strong);
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 18px 48px rgba(17, 17, 17, 0.18);
    }
    .palette-input {
      width: 100%;
      border: 0;
      border-bottom: 1px solid var(--line);
      padding: 13px 16px;
      font: 500 15px/1.4 var(--font-sans);
      background: var(--paper);
      color: var(--ink);
      outline: none;
    }
    .palette-list { max-height: 55vh; overflow-y: auto; padding: 6px; }
    .palette-list a {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 9px 10px;
      border-radius: 8px;
      color: var(--ink);
      text-decoration: none;
      font-size: 13.5px;
    }
    .palette-list a:hover { background: var(--brand-soft); color: var(--brand); }
    .palette-hint { font-size: 11.5px; color: var(--muted); flex-shrink: 0; }
    @media (max-width: 900px) {
      .menu-btn { display: inline-grid; place-items: center; }
      .shell { display: block; }
      .side {
        position: fixed;
        top: var(--top-h);
        left: 0;
        width: min(290px, 84vw);
        z-index: 50;
        transform: translateX(-104%);
        transition: transform 0.2s ease;
        box-shadow: 8px 0 28px rgba(17, 17, 17, 0.14);
      }
      .side[data-open] { transform: translateX(0); }
      .scrim[data-open] { display: block; }
      .main { padding: 20px 16px 96px; }
    }
    @media (max-width: 720px) {
      .top { padding: 0 12px; gap: 8px; }
      .top-start, .top-end { gap: 6px; }
      .brand { font-size: 13px; gap: 6px; min-width: 0; overflow: hidden; }
      .brand > span:last-child { overflow: hidden; text-overflow: ellipsis; }
      .brand-mark { flex-shrink: 0; }
      .site-up { flex-shrink: 0; padding: 0 8px; font-size: 12px; }
      .top-end .source-link { display: none; }
      .search-btn span, .search-btn kbd { display: none; }
      .search-btn { flex-shrink: 0; min-width: 34px; padding: 0; justify-content: center; }
      .search-btn::before { content: "⌕"; font-size: 16px; line-height: 1; }
      .prose .anim-desc { display: none; }
    }
  </style>
</head>
<body data-sections="${PREFIX}search-sections.json?v=${sectionsVersion}">
  <div class="progress-bar" id="progress-bar"></div>
  <header class="top">
    <div class="top-start">
      <button class="menu-btn" id="menu-btn" type="button" aria-label="打开目录" aria-expanded="false">☰</button>
      <a class="brand" href="${PREFIX}">
        <span class="brand-mark" aria-hidden="true">CC</span>
        <span>重塑 Claude Code 最佳实践</span>
      </a>
    </div>
    <div class="top-end">
      <button class="search-btn" id="search" type="button" aria-label="搜索章节">
        <span>搜索章节</span>
        <kbd>⌘K</kbd>
      </button>
      <a class="site-up" href="/" aria-label="返回 Skills123 主页">← Skills123</a>
      <a class="ghost source-link" href="${SOURCE_BLOG_URL}" target="_blank" rel="noreferrer">英文原文 ↗</a>
    </div>
  </header>
  <div class="shell">
    <aside class="side" id="side" aria-label="本页目录">
      <div class="side-group">
        <div class="side-label">开始</div>
        <a class="nav-item" href="${PREFIX}"><span>全文</span></a>
        <a class="nav-item" href="${SOURCE_BLOG_URL}" target="_blank" rel="noreferrer"><span>英文原文 ↗</span></a>
        <a class="nav-item" href="${SOURCE_ARTIFACT_URL}" target="_blank" rel="noreferrer"><span>Open Artifacts 原版 ↗</span></a>
      </div>
      <div class="side-group">
        <div class="side-label">本页目录</div>
        <nav class="side-toc">
          ${renderTocHtml(toc)}
        </nav>
      </div>
    </aside>
    <main id="main" class="main">
      <article class="doc">
        <nav class="crumb" aria-label="面包屑">
          <a href="/">Skills123</a><span>›</span><span>专题知识库</span><span>›</span><span>重塑 Claude Code 最佳实践</span>
        </nav>
        <header class="head">
          ${articleHeaderHtml}
        </header>
        <div class="prose">
${proseInnerHtml}
        </div>
        <footer class="article-footer">
          ${articleFooterHtml}
        </footer>
        <footer class="foot">非官方中文整理 · 原文 <a href="${SOURCE_BLOG_URL}" target="_blank" rel="noreferrer">Lydia Hallie / claude.dev</a> · 中文翻译与 12 个交互动画源自 <a href="${SOURCE_ARTIFACT_URL}" target="_blank" rel="noreferrer">Open Artifacts</a> · Skills123 专题知识库归档</footer>
      </article>
    </main>
  </div>
  <div class="scrim" id="scrim"></div>
  <div class="palette" id="palette" role="dialog" aria-modal="true" aria-label="搜索本页章节">
    <div class="palette-box">
      <input class="palette-input" id="palette-input" type="search" placeholder="搜索本页章节（如 Auto mode、沙箱、Hook、REVIEW.md）..." autocomplete="off">
      <div class="palette-list" id="palette-list"></div>
    </div>
  </div>
  <script src="${PREFIX}animations.js?v=${animVersion}" defer></script>
  <script>
    (() => {
      const side = document.getElementById("side");
      const scrim = document.getElementById("scrim");
      const menuBtn = document.getElementById("menu-btn");
      const toggleNav = (open) => {
        if (!side || !scrim || !menuBtn) return;
        side.toggleAttribute("data-open", open);
        scrim.toggleAttribute("data-open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
      };
      menuBtn?.addEventListener("click", () => toggleNav(!side.hasAttribute("data-open")));
      scrim?.addEventListener("click", () => toggleNav(false));
      side?.addEventListener("click", (e) => {
        if (e.target.closest?.("a") && side.hasAttribute("data-open")) toggleNav(false);
      });

      const spyLinks = [...document.querySelectorAll("[data-spy-link]")];
      const targets = spyLinks
        .map((link) => ({ link, el: document.getElementById((link.getAttribute("href") || "").slice(1)) }))
        .filter((entry) => entry.el);
      const bar = document.getElementById("progress-bar");
      const updateScroll = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        if (bar) bar.style.width = max > 0 ? \`\${Math.min(100, Math.max(0, (window.scrollY / max) * 100)).toFixed(1)}%\` : "0%";
        let current = targets[0];
        for (const item of targets) {
          if (item.el.getBoundingClientRect().top <= 130) current = item;
        }
        for (const item of targets) {
          item.link.classList.toggle("is-active", item === current);
        }
      };
      window.addEventListener("scroll", updateScroll, { passive: true });
      updateScroll();

      const palette = document.getElementById("palette");
      const input = document.getElementById("palette-input");
      const list = document.getElementById("palette-list");
      const searchBtn = document.getElementById("search");
      let sectionsPromise = null;
      const loadSections = () => {
        if (!sectionsPromise) {
          const url = document.body.dataset.sections;
          sectionsPromise = fetch(url).then((r) => (r.ok ? r.json() : [])).catch(() => []);
        }
        return sectionsPromise;
      };
      const renderHits = (items, query) => {
        const q = (query || "").trim().toLowerCase();
        const matched = q
          ? items.filter((it) => \`\${it.label} \${it.keywords}\`.toLowerCase().includes(q))
          : items;
        list.innerHTML = matched
          .map((it) => {
            const hash = it.href.includes("#") ? it.href.slice(it.href.indexOf("#")) : it.href;
            return \`<a href="\${hash}"><span>\${it.label}</span><span class="palette-hint">\${it.hint}</span></a>\`;
          })
          .join("");
      };
      const openPalette = async () => {
        palette.setAttribute("data-open", "");
        input.value = "";
        const items = await loadSections();
        renderHits(items, "");
        input.focus();
      };
      const closePalette = () => palette.removeAttribute("data-open");
      searchBtn?.addEventListener("click", openPalette);
      palette?.addEventListener("click", (e) => {
        if (e.target === palette || e.target.closest?.("a")) closePalette();
      });
      input?.addEventListener("input", async () => {
        renderHits(await loadSections(), input.value);
      });
      window.addEventListener("keydown", (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          palette.hasAttribute("data-open") ? closePalette() : openPalette();
        } else if (e.key === "Escape" && palette.hasAttribute("data-open")) {
          e.preventDefault();
          closePalette();
        }
      });
    })();
  </script>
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

async function main() {
  const cli = parseCliArgs(process.argv.slice(2));
  const sourceHtml = await readFile(join(SOURCE_DIR, "index.html"), "utf8");
  const animBytes = await readFile(join(SOURCE_DIR, "animations.js"));
  const animVersion = createHash("sha256").update(animBytes).digest("hex").slice(0, 12);

  const { articleHeaderHtml, articleFooterHtml, proseInnerHtml, toc } =
    buildProseInnerAndToc(sourceHtml);

  const title = "重塑 Claude Code 最佳实践";
  const description =
    "完整中文译本与 12 个交互式矢量动画：从引导、审批、验收到编排，搭建更安全、不跑偏且通过检查的长时间 Claude Code 会话配置。";

  const sections = toc.map((t) => ({
    label: t.level === 3 ? `${title} › ${t.text}` : t.text,
    hint: t.level === 3 ? "小节" : "章节",
    keywords: t.text,
    href: `${PREFIX}#${t.id}`,
  }));
  const sectionsJson = `${JSON.stringify(sections)}\n`;
  const sectionsVersion = createHash("sha256").update(sectionsJson).digest("hex").slice(0, 16);

  const rawPageHtml = renderPageHtml({
    title,
    description,
    articleHeaderHtml,
    articleFooterHtml,
    proseInnerHtml,
    toc,
    sectionsVersion,
    animVersion,
  });

  const { html: finalHtml, report } = applyMarginBands(rawPageHtml, rethinkingClaudeCodeDeck);

  await mkdir(OUT, { recursive: true });
  await copyFile(join(SOURCE_DIR, "animations.js"), join(OUT, "animations.js"));
  await writeFile(join(OUT, "search-sections.json"), sectionsJson);
  await writeFile(join(OUT, "index.html"), finalHtml);

  const sourceReadme = `# 重塑 Claude Code 最佳实践（中文翻译与动画）

- 稳定 id：\`rethinking-claude-code-best-practices\`
- 永久路由：\`/guides/rethinking-claude-code-best-practices/\`
- 英文原文：${SOURCE_BLOG_URL}（Lydia Hallie）
- 中文翻译与 12 个交互矢量动画源：${SOURCE_ARTIFACT_URL}
- 归档源：\`docs/rethinking-claude-code-best-practices-source/source/\`（\`index.html\`、\`styles.css\`、\`animations.js\`）
- 排版方案：Kami 羊皮纸单亮色右侧章节信息图带（248px 左目录 + 760px 左对齐正文 + 12 个交互矢量动画 + 21 张 S/M/L 右栏信息图，1320px 以下自动降级内联）
- 重建：\`node scripts/build-rethinking-claude-code-best-practices.mjs\`
`;
  await writeFile(join(OUT, "SOURCE-README.md"), sourceReadme);

  console.log(`Wrote ${PREFIX}`);
  console.log(`TOC ${toc.length}; search-sections ${sections.length}; v=${sectionsVersion}`);
  console.log(
    `  margin-bands: ${report.bandCount} bands, S=${report.tiers.S} M=${report.tiers.M} L=${report.tiers.L}, lightOnly=${report.lightOnlyApplied}`
  );
  if (cli.auditFactsDir) {
    await writeFactAudit(cli.auditFactsDir, rethinkingClaudeCodeDeck.id, report);
  }
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  main().catch((err) => {
    console.error(err.stack || err.message);
    process.exit(1);
  });
}
