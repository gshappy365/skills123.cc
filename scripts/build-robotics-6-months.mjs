#!/usr/bin/env node
/**
 * Build /guides/robotics-6-months/ from the archived Markdown source.
 * Applies the Kami parchment light-only margin-band infographic layout via
 * scripts/margin-bands.mjs with proseHash drift lock and --audit-facts CLI.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path, { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { applyMarginBands } from "./margin-bands.mjs";
import { roboticsDeck } from "./robotics-6-months-visuals.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_DIR = join(ROOT, "docs/robotics-6-months-source");
const SOURCE_PATH = join(SOURCE_DIR, "source/如何在6个月内成为机器人工程师_原文.md");
const SOURCE_SHA256_PATH = join(SOURCE_DIR, "source-sha256.txt");
const OUT_DIR = join(ROOT, "site/guides/robotics-6-months");
const PREFIX = "/guides/robotics-6-months/";
const CANONICAL_URL = "https://skills123.cc/guides/robotics-6-months/";
const SOURCE_URL = "https://mp.weixin.qq.com/s/Riy5I5sHP01rckoaTaXISA";

const CHAPTER_PARTS = {
  "roadmap-overview": "OVERVIEW",
  "setup-workbench": "SETUP · 01",
  "month-1-circuits": "MONTH 1 · 02",
  "month-2-motion": "MONTH 2 · 03",
  "month-3-arm": "MONTH 3 · 04",
  "month-4-ros2": "MONTH 4 · 05",
  "month-5-math": "MONTH 5 · 06",
  "month-6-learning": "MONTH 6 · 07",
  "free-resources": "RESOURCES",
  "actual-costs": "BUDGET",
  "market-and-salary": "APPENDIX",
  "epilogue": "EPILOGUE",
};

const HEADING_IDS = [
  ["工程师视角：招聘方实际看什么", "hiring-lens"],
  ["为什么现在是时候", "why-now"],
  ["本文包含什么", "whats-inside"],
  ["路线图总览", "roadmap-overview"],
  ["01. 准备好工作台、浏览器实验环境以及 AI 伙伴", "setup-workbench"],
  ["选择学习路径", "choose-track"],
  ["选择一种节奏", "choose-pace"],
  ["先仿真，后焊接", "sim-before-solder"],
  ["机器人实验室（Robotics Lab）", "robotics-lab-intro"],
  ["安装软件", "install-software"],
  ["找个 AI 实验搭档", "ai-lab-partner"],
  ["工作台与工具：真实预算参考", "workbench-budget"],
  ["02. 第 1 个月：识读电路图、焊接电路、进行测量", "month-1-circuits"],
  ["学习这六个电路", "six-circuits"],
  ["熟记一块板子", "know-one-board"],
  ["机器人实验室环节", "m1-robotics-lab"],
  ["购买与焊接", "buy-and-solder"],
  ["Python、终端与 Git", "python-terminal-git"],
  ["实测值与理论值对比（提示词）", "m1-prompt-measured"],
  ["练习任务", "m1-exercises", 1],
  ["里程碑", "m1-milestone", 1],
  ["03. 第 2 个月：让它动起来，感知环境并进行自我修正", "month-2-motion"],
  ['选择"大脑"', "m2-choose-brain"],
  ["框架决策", "m2-framework"],
  ["机器人实验室 11 项工作台任务", "m2-lab-11"],
  ["驱动电机与选择执行器", "m2-motors-actuators"],
  ["感知世界", "m2-sensors"],
  ["制作你的前两个机器人", "m2-first-two-robots"],
  ["提示 · 为什么我的开发板会重置", "m2-prompt-reset"],
  ["实践任务", "m2-exercises", 2],
  ["里程碑", "m2-milestone", 2],
  ["04. 第 3 个月：解读 PCB、打印关节部件，组装一台真实的机械臂", "month-3-arm"],
  ["两周掌握 CAD", "m3-cad"],
  ["3D 打印：材料、设备与校准", "m3-3d-printing"],
  ["解读真实的 PCB", "m3-read-pcb"],
  ["执行器与传动：机器人开发的真正难点", "m3-actuators-gears"],
  ["构建机械臂：SO-101", "m3-so101"],
  ["提示 · 购买舵机前请先评估扭矩需求", "m3-prompt-torque"],
  ["练习任务", "m3-exercises", 3],
  ["里程碑", "m3-milestone", 3],
  ["05. 第 4 个月：使用 ROS 2 将机器人各组件连接起来", "month-4-ros2"],
  ["选择 ROS 2 版本，并避开 ROS 1 陷阱", "m4-ros2-distro"],
  ["核心概念与数据流", "m4-core-concepts"],
  ["URDF 与 TF：ROS 中一半错误的来源", "m4-urdf-tf"],
  ["仿真选型", "m4-simulators"],
  ["Ros2_control、SLAM 与 Nav2：实现闭环", "m4-control-slam-nav2"],
  ["提示 · 调试我的 TF 树", "m4-prompt-tf"],
  ["实践任务", "m4-exercises", 4],
  ["里程碑", "m4-milestone", 4],
  ["06. 第 5 个月：让数学发挥实际作用", "month-5-math"],
  ["先补一周线性代数", "m5-linear-algebra"],
  ["根据数据整定 PID", "m5-pid"],
  ["正向与逆向运动学", "m5-kinematics"],
  ["从像素到抓取", "m5-vision-to-grasp"],
  ["提示 · 将讲座转化为实验环节", "m5-prompt-lecture"],
  ["实践任务", "m5-exercises", 5],
  ["里程碑", "m5-milestone", 5],
  ["07. 第 6 个月：教会机械臂，进而获得工作机会", "month-6-learning"],
  ["执行循环：录制 → 训练 → 部署", "m6-record-train-deploy"],
  ["没有终端？试试 LeLab", "m6-lelab"],
  ["VLA（视觉-语言-动作）模型", "m6-vla"],
  ["强化学习初探", "m6-rl"],
  ["选择一个专业方向", "m6-specialize"],
  ["构建作品集", "m6-portfolio"],
  ["获得工作机会", "m6-get-hired"],
  ["提示 · 为什么我的策略会失效", "m6-prompt-policy"],
  ["实践任务", "m6-exercises", 6],
  ["里程碑", "m6-milestone", 6],
  ["免费资源库：11 门课程、20 个代码仓库、12 个频道", "free-resources"],
  ["大学课程", "res-courses"],
  ["GitHub 仓库", "res-github"],
  ["YouTube 频道", "res-youtube"],
  ["实际成本明细", "actual-costs"],
  ["补充：市场需求与薪资（数据来自原资料）", "market-and-salary"],
  ["资本与招聘的错位", "mkt-capital-hiring"],
  ["薪资水平（美国全职）", "mkt-salary"],
  ["结语", "epilogue"],
];

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function unescapeEntities(text) {
  return String(text)
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function stripTags(html) {
  return unescapeEntities(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

function trimBadAutolinkSuffixes(html) {
  return html.replace(
    /<a href="(https?:\/\/[^"]+)">([\s\S]*?)<\/a>/g,
    (full, href, text) => {
      const cleanHref = unescapeEntities(href);
      const cleanText = unescapeEntities(text);
      if (cleanHref !== cleanText) return full;
      const m =
        /^(https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+?)([.,;:!?)'"\]]*[^\x00-\x7F][\s\S]*|[.,;:!?)'"\]]+)$/.exec(
          cleanHref
        );
      if (!m) return full;
      let url = m[1];
      let tail = m[2];
      while (url.length > 0 && /[.,;:!?)'"\]]$/.test(url)) {
        if (url.endsWith(")")) {
          const opens = (url.match(/\(/g) || []).length;
          const closes = (url.match(/\)/g) || []).length;
          if (closes <= opens) break;
        }
        tail = url.slice(-1) + tail;
        url = url.slice(0, -1);
      }
      return `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${escapeHtml(url)}</a>${escapeHtml(tail)}`;
    }
  );
}

function linkifyBareUrlsInHtml(html) {
  const parts = html.split(/(<[^>]+>)/g);
  let insideAnchor = 0;
  let insideCode = 0;
  let insidePre = 0;

  return parts
    .map((part) => {
      if (part.startsWith("<")) {
        const lower = part.toLowerCase();
        if (/^<a\b/.test(lower)) insideAnchor += 1;
        else if (/^<\/a\b/.test(lower)) insideAnchor = Math.max(0, insideAnchor - 1);
        else if (/^<code\b/.test(lower)) insideCode += 1;
        else if (/^<\/code\b/.test(lower)) insideCode = Math.max(0, insideCode - 1);
        else if (/^<pre\b/.test(lower)) insidePre += 1;
        else if (/^<\/pre\b/.test(lower)) insidePre = Math.max(0, insidePre - 1);
        return part;
      }
      if (insideAnchor > 0 || insideCode > 0 || insidePre > 0) return part;

      return part.replace(/https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+/g, (raw) => {
        let url = raw;
        let trail = "";
        while (url.length > 0 && /[.,;:!?)'"\]]$/.test(url)) {
          if (url.endsWith(")")) {
            const opens = (url.match(/\(/g) || []).length;
            const closes = (url.match(/\)/g) || []).length;
            if (closes <= opens) break;
          }
          trail = url.slice(-1) + trail;
          url = url.slice(0, -1);
        }
        const safeUrl = url.replaceAll("&amp;", "&");
        const hrefAttr = escapeHtml(safeUrl);
        return `<a href="${hrefAttr}" target="_blank" rel="noreferrer">${url}</a>${trail}`;
      });
    })
    .join("");
}

export function parseSource(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  let title = "";
  const metaLines = [];
  let bodyStart = 0;

  if (lines[0]?.startsWith("# ")) {
    title = lines[0].slice(2).trim();
    bodyStart = 1;
  }
  while (bodyStart < lines.length && lines[bodyStart].trim() === "") bodyStart += 1;
  while (bodyStart < lines.length && lines[bodyStart].startsWith(">")) {
    metaLines.push(lines[bodyStart].replace(/^>\s?/, "").trim());
    bodyStart += 1;
  }
  while (bodyStart < lines.length && lines[bodyStart].trim() === "") bodyStart += 1;

  // Escape literal angle-bracket placeholders outside fenced code blocks so marked never drops them.
  const bodyLines = lines.slice(bodyStart);
  let inFence = false;
  const escapedLines = bodyLines.map((line) => {
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
      return line;
    }
    if (inFence) return line;
    return line.replace(/<([^>\n]{1,40})>/g, "&lt;$1&gt;");
  });

  const convertedLines = [];
  let i = 0;
  inFence = false;
  while (i < escapedLines.length) {
    const line = escapedLines[i];
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
      convertedLines.push(line);
      i += 1;
      continue;
    }
    if (!inFence && line.startsWith(">")) {
      const qLines = [];
      while (i < escapedLines.length && escapedLines[i].startsWith(">")) {
        qLines.push(escapedLines[i].replace(/^>\s?/, ""));
        i += 1;
      }
      const promptText = qLines
        .map((l) => l.replaceAll("&lt;", "<").replaceAll("&gt;", ">"))
        .join("\n")
        .trim();
      const b64 = Buffer.from(promptText, "utf8").toString("base64");
      convertedLines.push(`\n<!--PROMPT:${b64}-->\n`);
      continue;
    }
    convertedLines.push(line);
    i += 1;
  }

  return { title, metaLines, bodyMd: convertedLines.join("\n") };
}

export function buildProseAndToc(sourceMd) {
  const { title, metaLines, bodyMd } = parseSource(sourceMd);
  let currentMonth = 0;
  const usedIds = new Set();
  const toc = [];
  const lookupQueue = HEADING_IDS.map(([label, id, month]) => ({ label, id, month: month ?? null }));

  const resolveHeadingId = (level, cleanText) => {
    if (level === 2) {
      const m = /^0(\d)\.\s/.exec(cleanText);
      if (m) currentMonth = Number(m[1]) - 1;
    }
    const idx = lookupQueue.findIndex(
      (item) => item.label === cleanText && (item.month === null || item.month === currentMonth)
    );
    if (idx === -1) {
      throw new Error(`Unmapped H${level} heading "${cleanText}" (month=${currentMonth})`);
    }
    const [entry] = lookupQueue.splice(idx, 1);
    if (usedIds.has(entry.id)) {
      throw new Error(`Duplicate heading id "${entry.id}"`);
    }
    usedIds.add(entry.id);
    return entry.id;
  };

  marked.setOptions({
    gfm: true,
    breaks: false,
    headerIds: false,
    mangle: false,
  });

  const renderer = new marked.Renderer();
  renderer.heading = function heading({ tokens, depth }) {
    const innerHtml = this.parser.parseInline(tokens);
    const rawText = stripTags(innerHtml);
    const cleanText = rawText.replace(/^▍\s*/, "").trim();
    const id = resolveHeadingId(depth, cleanText);
    const displayHtml = innerHtml.replace(/^▍\s*/, "");
    toc.push({ level: depth, id, text: cleanText, part: CHAPTER_PARTS[id] || null });
    const partAttr = CHAPTER_PARTS[id] ? ` data-part="${escapeHtml(CHAPTER_PARTS[id])}"` : "";
    return `<h${depth} id="${escapeHtml(id)}"${partAttr}>${displayHtml}</h${depth}>\n`;
  };

  renderer.code = function code({ text, lang }) {
    const label = (lang || "CODE").toUpperCase();
    return `<div class="code-block is-code"><div class="code-header"><span>${escapeHtml(label)}</span><button class="copy-btn" type="button" data-copy>复制</button></div><pre><code>${escapeHtml(text)}</code></pre></div>\n`;
  };

  renderer.table = function table(token) {
    const headerCells = token.header
      .map((cell) => `<th>${this.parser.parseInline(cell.tokens)}</th>`)
      .join("");
    const bodyRows = token.rows
      .map((row) => {
        const tds = row.map((cell) => `<td>${this.parser.parseInline(cell.tokens)}</td>`).join("");
        return `<tr>${tds}</tr>`;
      })
      .join("");
    return `<div class="table-wrap"><table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>\n`;
  };

  let html = marked.parse(bodyMd, { renderer });
  if (lookupQueue.length > 0) {
    throw new Error(`Unused heading ID mappings: ${JSON.stringify(lookupQueue)}`);
  }

  html = html.replace(/<!--PROMPT:([A-Za-z0-9+/=]+)-->/g, (_, b64) => {
    const text = Buffer.from(b64, "base64").toString("utf8");
    return `<div class="code-block prompt-block"><div class="code-header"><span>PROMPT · 可复制提示词</span><button class="copy-btn" type="button" data-copy>复制</button></div><pre>${escapeHtml(text)}</pre></div>`;
  });
  html = html.replace(/<p>\s*(<div class="code-block prompt-block">[\s\S]*?<\/div>)\s*<\/p>/g, "$1");
  html = trimBadAutolinkSuffixes(html);
  html = linkifyBareUrlsInHtml(html);
  html = html.replace(
    /<a href="(https?:\/\/[^"]+)">/g,
    '<a href="$1" target="_blank" rel="noreferrer">'
  );

  return { title, metaLines, proseInnerHtml: html.trim(), toc };
}

function renderTocHtml(toc) {
  return toc
    .map((item) => {
      const partHtml =
        item.part && item.level === 2
          ? `<div class="nav-part">${escapeHtml(item.part)}</div>`
          : "";
      const cls = item.level === 3 ? "nav-item nav-sub" : "nav-item";
      return `${partHtml}<a class="${cls}" data-spy-link href="#${escapeHtml(item.id)}"><span>${escapeHtml(item.text)}</span></a>`;
    })
    .join("\n          ");
}

function renderPageHtml({ title, description, metaLines, proseInnerHtml, toc, sectionsVersion }) {
  const metaHtml = metaLines
    .map((line) => `<span>${linkifyBareUrlsInHtml(escapeHtml(line))}</span>`)
    .join("");

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>${escapeHtml(title)} — Skills123 专题知识库</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${CANONICAL_URL}">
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
      --nav-w: 248px;
      --read: 760px;
      --top-h: 56px;
      --radius: 10px;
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
    a { color: var(--brand); text-underline-offset: 3px; word-break: break-word; }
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
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .brand-mark {
      width: 24px;
      height: 24px;
      border-radius: 6px;
      background: var(--brand);
      color: #fff;
      display: inline-grid;
      place-items: center;
      font: 700 11px/1 var(--font-mono);
      flex-shrink: 0;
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
      font: 700 10.5px/1.3 var(--font-mono);
      color: var(--muted);
      letter-spacing: 0.04em;
    }
    .nav-item {
      display: block;
      padding: 4px 8px;
      border-radius: 6px;
      color: var(--ink);
      text-decoration: none;
      font-size: 12.5px;
      line-height: 1.45;
      border-left: 2px solid transparent;
    }
    .nav-item:hover { background: var(--wash); }
    .nav-sub { padding-left: 18px; font-size: 12px; color: var(--muted); }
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
      flex-wrap: wrap;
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
      flex-direction: column;
      gap: 4px;
      padding: 10px 14px;
      border-left: 3px solid var(--brand);
      background: var(--paper);
      border-radius: 0 8px 8px 0;
      border-top: 1px solid var(--line);
      border-right: 1px solid var(--line);
      border-bottom: 1px solid var(--line);
      font: 400 13px/1.55 var(--font-sans);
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
      font: 600 11px/1.35 var(--font-mono);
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
    .prose p { margin: 0 0 1em; overflow-wrap: anywhere; }
    .prose ul, .prose ol { margin: 0 0 1.1em; padding-left: 1.45em; }
    .prose li { margin-bottom: 0.48em; overflow-wrap: anywhere; }
    .prose code {
      font-family: var(--font-mono);
      font-size: 0.87em;
      background: var(--wash);
      padding: 0.12em 0.36em;
      border-radius: 4px;
      border: 1px solid var(--line-strong);
      word-break: break-word;
    }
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
      min-width: 420px;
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
      border: 1px solid rgba(255, 255, 255, 0.24);
      background: transparent;
      color: inherit;
      font-family: var(--font-sans);
      font-size: 11px;
      padding: 2px 9px;
      border-radius: 4px;
      cursor: pointer;
    }
    .prose .copy-btn:hover { opacity: 0.85; }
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
    .prose .code-block.is-code code {
      background: transparent;
      border: 0;
      padding: 0;
      color: inherit;
      font-size: inherit;
      word-break: normal;
    }
    .band-aside { overflow-wrap: anywhere; }
    .foot {
      max-width: var(--read);
      margin-top: 36px;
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
    .palette-hint { font: 500 11px/1.2 var(--font-mono); color: var(--muted); flex-shrink: 0; }
    @media (max-width: 900px) {
      .menu-btn { display: inline-grid; place-items: center; }
      .shell { display: block; }
      .side {
        position: fixed;
        top: var(--top-h);
        left: 0;
        width: min(296px, 86vw);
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
      .brand { font-size: 13px; gap: 6px; min-width: 0; }
      .brand > span:last-child { overflow: hidden; text-overflow: ellipsis; }
      .top-end .source-link { display: none; }
      .search-btn span, .search-btn kbd { display: none; }
      .search-btn { flex-shrink: 0; min-width: 34px; padding: 0; justify-content: center; }
      .search-btn::before { content: "⌕"; font-size: 16px; line-height: 1; }
    }
  </style>
</head>
<body data-sections="${PREFIX}search-sections.json?v=${sectionsVersion}">
  <div class="progress-bar" id="progress-bar"></div>
  <header class="top">
    <div class="top-start">
      <button class="menu-btn" id="menu-btn" type="button" aria-label="打开目录" aria-expanded="false">☰</button>
      <a class="brand" href="${PREFIX}">
        <span class="brand-mark" aria-hidden="true">R6</span>
        <span>6 个月成为机器人工程师</span>
      </a>
    </div>
    <div class="top-end">
      <button class="search-btn" id="search" type="button" aria-label="搜索章节">
        <span>搜索章节</span>
        <kbd>⌘K</kbd>
      </button>
      <a class="site-up" href="/" aria-label="返回 Skills123 主页">← Skills123</a>
      <a class="ghost source-link" href="${SOURCE_URL}" target="_blank" rel="noreferrer">原文 ↗</a>
    </div>
  </header>
  <div class="shell">
    <aside class="side" id="side" aria-label="本页目录">
      <div class="side-group">
        <div class="side-label">开始</div>
        <a class="nav-item" href="${PREFIX}"><span>全文</span></a>
        <a class="nav-item" href="${SOURCE_URL}" target="_blank" rel="noreferrer"><span>公众号原文 ↗</span></a>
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
          <a href="/">Skills123</a><span>›</span><span>专题知识库</span><span>›</span><span>6 个月成为机器人工程师</span>
        </nav>
        <header class="head">
          <div class="eyebrow">26 周实战路线图 · Kami 右栏信息图版</div>
          <h1>${escapeHtml(title)}</h1>
          <p class="subtitle">${escapeHtml(description)}</p>
          <div class="meta-row">${metaHtml}</div>
        </header>
        <div class="prose">
${proseInnerHtml}
        </div>
        <footer class="foot">非商业整理与归档 · 原出处：<a href="${SOURCE_URL}" target="_blank" rel="noreferrer">公众号「火鸡兄弟 / Turkey Bro」</a> · Skills123 专题知识库（49 张 Kami 羊皮纸右栏信息图带，1320px 以下自动降级内联）</footer>
      </article>
    </main>
  </div>
  <div class="scrim" id="scrim"></div>
  <div class="palette" id="palette" role="dialog" aria-modal="true" aria-label="搜索本页章节">
    <div class="palette-box">
      <input class="palette-input" id="palette-input" type="search" placeholder="搜索章节（如 ROS 2、SO-101、PID、LeRobot、薪资）..." autocomplete="off">
      <div class="palette-list" id="palette-list"></div>
    </div>
  </div>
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
        if (bar) bar.style.width = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)).toFixed(1) + "%" : "0%";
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
      const escapeText = (s) =>
        String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      const renderHits = (items, query) => {
        const q = (query || "").trim().toLowerCase();
        const matched = q
          ? items.filter((it) => (it.label + " " + it.keywords).toLowerCase().includes(q))
          : items;
        list.innerHTML = matched
          .map((it) => {
            const hash = it.href.includes("#") ? it.href.slice(it.href.indexOf("#")) : it.href;
            return '<a href="' + escapeText(hash) + '"><span>' + escapeText(it.label) + '</span><span class="palette-hint">' + escapeText(it.hint) + '</span></a>';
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

      document.addEventListener("click", async (e) => {
        const btn = e.target.closest?.("[data-copy]");
        if (!btn) return;
        const pre = btn.closest(".code-block")?.querySelector("pre");
        if (!pre) return;
        const text = pre.innerText || pre.textContent || "";
        const done = () => {
          const orig = btn.textContent;
          btn.textContent = "已复制";
          setTimeout(() => { btn.textContent = orig; }, 1400);
        };
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
          } else {
            const ta = document.createElement("textarea");
            ta.value = text;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
          }
          done();
        } catch {
          btn.textContent = "复制失败";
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

async function main() {
  const cli = parseCliArgs(process.argv.slice(2));
  const rawBytes = await readFile(SOURCE_PATH);
  const actualSha = createHash("sha256").update(rawBytes).digest("hex");
  const pinnedSha = (await readFile(SOURCE_SHA256_PATH, "utf8")).trim().split(/\s+/)[0];
  if (actualSha !== pinnedSha) {
    throw new Error(`Source SHA-256 mismatch: expected ${pinnedSha}, got ${actualSha}`);
  }

  const description =
    "6 个月每周 10–15 小时的机器人工程师自学路线图：从电路、焊接、ESP32、3D 打印与 SO-101 机械臂，到 ROS 2、PID/IK、计算机视觉、LeRobot 模仿学习与作品集求职。";
  const { title, metaLines, proseInnerHtml, toc } = buildProseAndToc(rawBytes.toString("utf8"));

  const sections = toc.map((t) => ({
    label: t.level === 3 ? `${title} › ${t.text}` : t.text,
    hint: t.part ? t.part : t.level === 3 ? "小节" : "章节",
    keywords: `${t.text} ${t.part || ""}`.trim(),
    href: `${PREFIX}#${t.id}`,
  }));
  const sectionsJson = `${JSON.stringify(sections)}\n`;
  const sectionsVersion = createHash("sha256").update(sectionsJson).digest("hex").slice(0, 16);

  const rawPageHtml = renderPageHtml({
    title,
    description,
    metaLines,
    proseInnerHtml,
    toc,
    sectionsVersion,
  });
  const { html: finalHtml, report } = applyMarginBands(rawPageHtml, roboticsDeck);

  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(join(OUT_DIR, "search-sections.json"), sectionsJson, "utf8");
  await writeFile(join(OUT_DIR, "index.html"), finalHtml, "utf8");

  const sourceReadme = `# 如何在6个月内成为机器人工程师（附资源）

- 稳定 id：\`robotics-6-months\`
- 永久路由：\`/guides/robotics-6-months/\`
- 原文出处：${SOURCE_URL}（公众号「火鸡兄弟 / Turkey Bro」· 作者 DeRonin）
- 归档源：\`docs/robotics-6-months-source/source/如何在6个月内成为机器人工程师_原文.md\`（SHA-256 见 \`source-sha256.txt\`）
- 许可与用途：未找到上游开放许可；仅作非商业中文整理与归档，并保留原文链接；如权利人提出异议或转商用请下架。
- 排版方案：Kami 羊皮纸单亮色右侧章节信息图带（248px 左目录 + 760px 左对齐正文 + 49 张 S/M/L 右栏信息图，1320px 以下自动降级内联）
- 重建：\`node scripts/build-robotics-6-months.mjs\`
`;
  await writeFile(join(OUT_DIR, "SOURCE-README.md"), sourceReadme, "utf8");

  console.log(`Wrote ${PREFIX}`);
  console.log(`TOC ${toc.length}; search-sections ${sections.length}; v=${sectionsVersion}`);
  console.log(
    `  margin-bands: ${report.bandCount} bands, S=${report.tiers.S} M=${report.tiers.M} L=${report.tiers.L}, lightOnly=${report.lightOnlyApplied}`
  );

  if (cli.auditFactsDir) {
    await mkdir(cli.auditFactsDir, { recursive: true });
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
    const outPath = path.join(cli.auditFactsDir, "robotics-6-months.json");
    await writeFile(
      outPath,
      `${JSON.stringify({ guideId: "robotics-6-months", bandCount: bands.length, bands }, null, 2)}\n`
    );
    const englishCount = bands.reduce((sum, b) => sum + b.ungroundedTokens.english.length, 0);
    const numberCount = bands.reduce((sum, b) => sum + b.ungroundedTokens.numbers.length, 0);
    console.log(`  fact-audit: ${outPath} (ungrounded english=${englishCount}, numbers=${numberCount})`);
  }
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
