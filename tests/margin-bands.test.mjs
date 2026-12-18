import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import * as marginBands from "../scripts/margin-bands.mjs";

const {
  MARGIN_LAYOUT_SPEC,
  applyMarginBands,
  auditPublishedMarginBands,
  evaluateMarginGeometryInBrowser,
} = marginBands;

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_HTML_PATH = path.join(REPO_ROOT, "docs/founders-playbook-source/source/index.html");

function buildSample7ArchetypeDeck() {
  return {
    id: "founders-playbook",
    lightOnly: true,
    bands: [
      {
        id: "cover-overview",
        startId: "cover",
        kicker: "GUIDE MAP",
        title: "AI 原生创业四阶段总览",
        caption: "4 阶段 · 79 节 · 预计精读 85 分钟",
        visual: {
          kind: "metric-strip",
          items: [
            { value: "4 阶段", label: "构想 · MVP · 发布 · 规模化", tone: "brand" },
            { value: "85 min", label: "完整手册预计精读" },
          ],
          formula: "构想 → MVP → 发布 → 规模化",
        },
      },
      {
        id: "lifecycle-shift",
        startId: "ch-lifecycle",
        kicker: "PARADIGM SHIFT",
        title: "2026 创业剧本对比",
        visual: {
          kind: "compare-split",
          left: {
            heading: "传统线性剧本",
            emphasis: "muted",
            points: ["想法 → 融资 → 招人", "按季度推进验证", "跨阶段必须扩招"],
          },
          right: {
            heading: "AI 原生剧本",
            emphasis: "brand",
            points: ["95% 代码由 AI 生成", "单人可交付生产系统", "验证-建造同步运转"],
          },
          verdict: "AI 抹平技术门槛",
        },
      },
      {
        id: "founder-orchestrator",
        startId: "ch-founder",
        kicker: "FOUNDER ROLE",
        title: "创始人：从执行者到编排者",
        visual: {
          kind: "step-flow",
          nodes: [
            { step: "01", title: "行业洞察", detail: "定义真痛点", tool: "Claude" },
            { step: "02", title: "智能体交付", detail: "生成与测试代码", tool: "Code" },
            { step: "03", title: "运营自动化", detail: "打通协同流程", tool: "Cowork" },
          ],
          outcome: "非技术也可交付生产级产品",
        },
      },
      {
        id: "lean-ai-pillars",
        startId: "赋能精干初创团队的-ai-工具能力",
        kicker: "CORE PILLARS",
        title: "三大 AI 支柱能力矩阵",
        visual: {
          kind: "matrix-cards",
          cards: [
            { tag: "研究", title: "深度研究与推演", detail: "竞品、Cap Table、PRD 与事前验尸", metric: "全天候" },
            { tag: "工程", title: "智能体编程", detail: "大白话生成、测试与重构代码库", metric: "按天交付" },
            { tag: "运营", title: "工作流自动化", detail: "CRM、周报与文档自动同步", metric: "Cowork" },
            { tag: "编排", title: "时机与编排", detail: "决定何时用何工具释放超人数杠杆", accent: true },
          ],
          summary: "小团队跑出大组织势能",
        },
      },
      {
        id: "idea-charter",
        startId: "ch-idea",
        kicker: "PHASE 01",
        title: "构想阶段验证与陷阱清单",
        visual: {
          kind: "checklist-gate",
          gateName: "Problem-Solution Fit",
          metricHighlight: "6 项核验",
          criteria: [
            { label: "痛点真实高频", signal: "具体到职位、频率与耗时" },
            { label: "客群足以成市", signal: "明确谁承受痛点与付费意愿" },
            { label: "现有方案缝隙", signal: "摸清竞品解法与未解痛点" },
            { label: "方案可行边界", signal: "区分预设问题与真实浮现问题" },
            { label: "警惕过早规模化", signal: "认知判断永远跑在写代码前" },
            { label: "反向证伪假设", signal: "令 Claude 找反面证据防确认偏误" },
          ],
          antiSignal: "避免把“动手做原型”当成“做验证”",
        },
      },
      {
        id: "idea-interview-loop",
        startId: "访谈后复盘分析",
        kicker: "INTERVIEW OPS",
        title: "客户探索与复盘飞轮",
        visual: {
          kind: "loop-diagram",
          centerLabel: "5 场双清单复盘",
          stages: [
            { label: "精准外联", detail: "Cowork 起草并跟踪第 7 天回访" },
            { label: "MCP 排期", detail: "自动写入日历并刷新追踪表" },
            { label: "正反清单", detail: "每 5 场排查确认偏误盲点" },
          ],
          exitRule: "反面信号同样决定下一步方向",
        },
      },
      {
        id: "resources-cases",
        startId: "创业者实战案例",
        kicker: "FIELD PROOF",
        title: "10 家 AI 原生公司行业图谱",
        visual: {
          kind: "case-atlas",
          clusters: [
            {
              sector: "软件开发与运营",
              items: [
                { name: "YC 三家 (F24-S25)", proof: "HumanLayer / Ambral / Vulcan 加速交付" },
                { name: "Anything", proof: "赋能 150 万名零代码用户" },
                { name: "Airtree", proof: "Cowork 串联 10+ 工具" },
              ],
            },
            {
              sector: "医疗合规与安全",
              items: [
                { name: "Carta Healthcare", proof: "年处理 22,000 例手术，耗时 -66%" },
                { name: "Zingage", proof: "7x24 居家护理调度，守护 PHI" },
                { name: "Cogent", proof: "漏洞排查到修复自动化闭环" },
              ],
            },
            {
              sector: "法务 / 采购 / 公益",
              items: [
                { name: "GC AI & Wordsmith", proof: "合同审阅与核查引擎" },
                { name: "Duvo", proof: "Zero Data Retention 采购自动化" },
                { name: "Kindora", proof: "公益资助方匹配 + MCP" },
              ],
            },
          ],
          programs: ["Anthropic 创业扶持计划", "Claude 开发者社区 & 实战峰会"],
        },
      },
    ],
  };
}

test("margin-bands exposes exact 4 public exports", () => {
  assert.deepEqual(Object.keys(marginBands).sort(), [
    "MARGIN_LAYOUT_SPEC",
    "applyMarginBands",
    "auditPublishedMarginBands",
    "evaluateMarginGeometryInBrowser",
  ]);
  assert.equal(typeof evaluateMarginGeometryInBrowser, "function");
});

test("lossless round-trip across real source HTML, 7 inline h2 lines, table-wrap, and 79 headings", async () => {
  const sourceHtml = await readFile(SOURCE_HTML_PATH, "utf8");
  const deck = buildSample7ArchetypeDeck();
  const { html, report } = applyMarginBands(sourceHtml, deck);

  assert.equal(report.deckId, "founders-playbook");
  assert.equal(report.hasPreamble, true);
  assert.equal(report.bandCount, 7);
  assert.equal(report.headingCount, 79);
  assert.equal(report.blockCount, 308);
  assert.equal(report.lightOnlyApplied, true);

  const audit = auditPublishedMarginBands(html, sourceHtml);
  assert.equal(audit.headingCount, 79);
  assert.equal(audit.headingsExactMatch, true);
  assert.equal(audit.cardHeadingsAbsent, true);
  assert.equal(audit.hiddenHeadingsAbsent, true);
  assert.equal(audit.proseByteExact, true);
  assert.equal(audit.hasDarkMode, false);
  assert.equal(audit.proseCssIntact, true);

  assert.ok(html.includes('<div class="prose-preamble">'));
  assert.ok(html.includes('data-band-id="cover-overview"'));
  assert.ok(html.includes('data-band-lead="h2"'));
  assert.ok(html.includes('data-band-lead="h3"'));
  assert.ok(html.includes('data-band-lead="h4"'));
  assert.ok(html.includes('<div class="table-wrap">'));
});

test("escapes user-provided strings in cards and rejects raw HTML heading injection", async () => {
  const sourceHtml = await readFile(SOURCE_HTML_PATH, "utf8");
  const deck = buildSample7ArchetypeDeck();
  deck.bands[0].title = '标题 <h2 id="cover">注入</h2> & "引号"';
  const { html } = applyMarginBands(sourceHtml, deck);

  assert.ok(html.includes("&lt;h2 id=&quot;cover&quot;&gt;注入&lt;/h2&gt; &amp; &quot;引号&quot;"));
  const audit = auditPublishedMarginBands(html, sourceHtml);
  assert.equal(audit.cardHeadingsAbsent, true);
  assert.equal(audit.headingsExactMatch, true);
});

test("rejects out-of-order or missing startId in MarginDeck", async () => {
  const sourceHtml = await readFile(SOURCE_HTML_PATH, "utf8");
  const outOfOrder = buildSample7ArchetypeDeck();
  [outOfOrder.bands[1], outOfOrder.bands[2]] = [outOfOrder.bands[2], outOfOrder.bands[1]];

  assert.throws(() => applyMarginBands(sourceHtml, outOfOrder), /monotonic order/);

  const missingStart = buildSample7ArchetypeDeck();
  missingStart.bands[1].startId = "non-existent-heading";
  assert.throws(() => applyMarginBands(sourceHtml, missingStart), /missing startId/);

  const wrongFirst = buildSample7ArchetypeDeck();
  wrongFirst.bands = wrongFirst.bands.slice(1);
  assert.throws(() => applyMarginBands(sourceHtml, wrongFirst), /must match first heading/);
});

test("rejects unknown visual.kind at deck boundary", async () => {
  const sourceHtml = await readFile(SOURCE_HTML_PATH, "utf8");
  const badDeck = buildSample7ArchetypeDeck();
  badDeck.bands[0].visual = { kind: "raw-html-card", html: "<h2>boom</h2>" };

  assert.throws(() => applyMarginBands(sourceHtml, badDeck), /unknown visual\.kind/);
});

test("detects dark-mode residue and heading leaks inside .band-aside during audit", async () => {
  const sourceHtml = await readFile(SOURCE_HTML_PATH, "utf8");
  const darkDeck = buildSample7ArchetypeDeck();
  darkDeck.lightOnly = false;
  const { html: withDark } = applyMarginBands(sourceHtml, darkDeck);
  const darkAudit = auditPublishedMarginBands(withDark, sourceHtml);
  assert.equal(darkAudit.hasDarkMode, true);

  const lightDeck = buildSample7ArchetypeDeck();
  const { html: cleanHtml } = applyMarginBands(sourceHtml, lightDeck);
  const leakedHeadingHtml = cleanHtml.replace(
    '<div class="mg-title">',
    '<h3 id="ch-idea">Leak</h3><div class="mg-title">'
  );
  const leakAudit = auditPublishedMarginBands(leakedHeadingHtml, sourceHtml);
  assert.equal(leakAudit.cardHeadingsAbsent, false);
  assert.equal(leakAudit.headingsExactMatch, false);

  const leakedIdHtml = cleanHtml.replace(
    '<div class="mg-title">',
    '<div id="ch-idea" class="mg-title">'
  );
  const idLeakAudit = auditPublishedMarginBands(leakedIdHtml, sourceHtml);
  assert.equal(idLeakAudit.cardHeadingsAbsent, false);
});

test("supports preambleBand, non-Kami source upgrade, figure height, and arbitrary theme keys", async () => {
  const ideasSourcePath = fileURLToPath(
    new URL("../docs/ideas-into-ai-agents-source/source/index.html", import.meta.url)
  );
  const sourceHtml = await readFile(ideasSourcePath, "utf8");
  const { html, report } = applyMarginBands(sourceHtml, {
    id: "ideas-into-ai-agents",
    lightOnly: true,
    preambleBand: {
      id: "preamble-overview",
      kicker: "OVERVIEW",
      title: "五阶段十三步构建闭环",
      visual: {
        kind: "matrix-cards",
        cards: [
          { tag: "阶段 1–2", title: "筛选与设计", detail: "优先级检查点与架构/平台/验收标准" },
          { tag: "阶段 3", title: "构建与评估", detail: "零日原型、黄金数据集、爬坡调优与影子模式" },
          { tag: "阶段 4–5", title: "上线与运营", detail: "签字放行、渐进放量与持续维护" },
          { tag: "关键瓶颈", title: "外围配套优先", detail: "权限、专家评审与风控审批决定工期", accent: true },
        ],
      },
    },
    bands: [
      {
        id: "all-sections",
        startId: "阶段一-评估优先级-prioritize",
        kicker: "ALL",
        title: "全篇合集",
        visual: {
          kind: "matrix-cards",
          cards: [
            { tag: "01", title: "评估优先级", detail: "两道检查点" },
            { tag: "02", title: "调研与设计", detail: "ARD 与平台" },
            { tag: "03", title: "构建与评估", detail: "黄金数据集" },
            { tag: "04", title: "上线与运营", detail: "持续运维" },
          ],
        },
      },
    ],
  });

  assert.equal(report.bandCount, 2);
  assert.equal(report.headingCount, 25);
  assert.equal(report.bands[0].leadKind, "preamble");
  assert.equal(report.bands[0].tier, "L");
  assert.ok(report.bands[0].prose.estimatedProsePx >= 1200);

  const audit = auditPublishedMarginBands(html, sourceHtml);
  assert.equal(audit.headingCount, 25);
  assert.equal(audit.headingsExactMatch, true);
  assert.equal(audit.proseByteExact, true);
  assert.equal(audit.hasDarkMode, false);
  assert.equal(audit.proseCssIntact, true);
});

test("validates proseHash format, enforces requireProseHash, and catches prose or img alt drift", async () => {
  const sourceHtml = await readFile(SOURCE_HTML_PATH, "utf8");
  const baseDeck = buildSample7ArchetypeDeck();
  const { report } = applyMarginBands(sourceHtml, baseDeck);

  assert.equal(report.bands.length, 7);
  for (const band of report.bands) {
    assert.match(band.proseHash, /^[a-f0-9]{12}$/);
    assert.ok(band.proseText.length > 0);
    assert.ok(band.cardText.length > 0);
    assert.ok(Array.isArray(band.imgAlts));
    assert.ok(Array.isArray(band.ungroundedTokens.english));
    assert.ok(Array.isArray(band.ungroundedTokens.numbers));
  }

  const badFlagDeck = buildSample7ArchetypeDeck();
  badFlagDeck.requireProseHash = "yes";
  assert.throws(() => applyMarginBands(sourceHtml, badFlagDeck), /requireProseHash must be boolean/);

  const badHashDeck = buildSample7ArchetypeDeck();
  badHashDeck.bands[0].proseHash = "NOT-A-HEX-HASH";
  assert.throws(() => applyMarginBands(sourceHtml, badHashDeck), /12-char lowercase hex/);

  const missingHashDeck = buildSample7ArchetypeDeck();
  missingHashDeck.requireProseHash = true;
  assert.throws(
    () => applyMarginBands(sourceHtml, missingHashDeck),
    new RegExp(`missing proseHash \\(current: "${report.bands[0].proseHash}"\\)`)
  );

  const lockedDeck = buildSample7ArchetypeDeck();
  lockedDeck.requireProseHash = true;
  lockedDeck.bands.forEach((band, idx) => {
    band.proseHash = report.bands[idx].proseHash;
  });
  const lockedResult = applyMarginBands(sourceHtml, lockedDeck);
  assert.equal(lockedResult.report.bandCount, 7);

  const staleHashDeck = structuredClone(lockedDeck);
  staleHashDeck.bands[1].proseHash = "000000000000";
  assert.throws(
    () => applyMarginBands(sourceHtml, staleHashDeck),
    /proseHash mismatch: deck has "000000000000", prose is "[a-f0-9]{12}"; review card accuracy before re-stamping/
  );

  const driftedHtml = sourceHtml.replaceAll("AI 原生", "AI 驱动");
  assert.throws(() => applyMarginBands(driftedHtml, lockedDeck), /proseHash mismatch/);
});

test("hashes <img alt> inside preambleBand and flags ungrounded English terms and numbers", async () => {
  const ideasSourcePath = fileURLToPath(
    new URL("../docs/ideas-into-ai-agents-source/source/index.html", import.meta.url)
  );
  const sourceHtml = await readFile(ideasSourcePath, "utf8");
  const deck = {
    id: "ideas-grounding-check",
    lightOnly: true,
    requireProseHash: true,
    preambleBand: {
      id: "preamble-check",
      kicker: "UNGROUNDED KICKER IGNORED",
      title: "包含 PhantomTerm 与 777% 的测试卡",
      visual: {
        kind: "matrix-cards",
        cards: [
          { tag: "01", title: "Anthropic 案例", detail: "GhostEngine 提升 888 倍" },
          { tag: "02", title: "第二项", detail: "普通中文说明" },
          { tag: "03", title: "第三项", detail: "另一项中文说明" },
          { tag: "04", title: "第四项", detail: "保持 L 档高度达标" },
        ],
      },
    },
    bands: [
      {
        id: "rest-of-doc",
        startId: "阶段一-评估优先级-prioritize",
        kicker: "REST",
        title: "剩余章节",
        visual: {
          kind: "matrix-cards",
          cards: [
            { tag: "01", title: "评估", detail: "优先级检查点" },
            { tag: "02", title: "设计", detail: "设计方案" },
            { tag: "03", title: "构建", detail: "构建评估" },
            { tag: "04", title: "上线", detail: "上线运维" },
          ],
        },
      },
    ],
  };

  const unlocked = structuredClone(deck);
  unlocked.requireProseHash = false;
  const { report } = applyMarginBands(sourceHtml, unlocked);
  assert.ok(report.bands[0].imgAlts.length >= 1);
  assert.ok(report.bands[0].ungroundedTokens.english.includes("PhantomTerm"));
  assert.ok(report.bands[0].ungroundedTokens.english.includes("GhostEngine"));
  assert.ok(!report.bands[0].ungroundedTokens.english.includes("UNGROUNDED"));
  assert.ok(!report.bands[0].ungroundedTokens.english.includes("Anthropic"));
  assert.ok(report.bands[0].ungroundedTokens.numbers.includes("777%"));
  assert.ok(report.bands[0].ungroundedTokens.numbers.includes("888"));
  assert.ok(!report.bands[0].ungroundedTokens.numbers.includes("01"));

  deck.preambleBand.proseHash = report.bands[0].proseHash;
  deck.bands[0].proseHash = report.bands[1].proseHash;
  assert.equal(applyMarginBands(sourceHtml, deck).report.bandCount, 2);

  const altChangedHtml = sourceHtml.replace(
    /alt="([^"]+)"/,
    (_, alt) => `alt="${alt}（已修改）"`
  );
  assert.throws(() => applyMarginBands(altChangedHtml, deck), /preamble-check" proseHash mismatch/);
});
