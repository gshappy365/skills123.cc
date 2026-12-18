import { createHash } from "node:crypto";

const PROSE_HASH_RE = /^[a-f0-9]{12}$/;

const VOID_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

const VALID_VISUAL_KINDS = new Set([
  "metric-strip",
  "compare-split",
  "step-flow",
  "matrix-cards",
  "checklist-gate",
  "loop-diagram",
  "case-atlas",
]);

export const MARGIN_LAYOUT_SPEC = Object.freeze({
  navWidthPx: 248,
  proseWidthPx: 760,
  railBreakpointPx: 1320,
  desktopWidePx: 1440,
  ultraWidePx: 1600,
  railMaxPx: 420,
  railGapCompactPx: 24,
  railGapDesktopPx: 32,
  railGapWidePx: 40,
  mainPadCompactLeftPx: 32,
  mainPadCompactRightPx: 24,
  mainPadDesktopPx: 40,
  lightBgHex: "#f5f4ed",
  lightBgRgb: "rgb(245, 244, 237)",
  leadTopOffsetPx: Object.freeze({ preamble: 0, h2: 52, h3: 34, h4: 24 }),
  tierPolicy: Object.freeze({
    S: Object.freeze({ maxProsePx: 460, minCardPx: 140, maxCardPx: 300, maxOverhangRatio: 1.15 }),
    M: Object.freeze({ maxProsePx: 940, minCardPx: 260, maxCardPx: 500, maxOverhangRatio: 1.15 }),
    L: Object.freeze({ maxProsePx: Infinity, minCardPx: 440, maxCardPx: 780, maxOverhangRatio: 1.0 }),
  }),
});

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function assertNonEmptyString(value, field) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`Invalid MarginDeck: expected non-empty string for ${field}`);
  }
}

function assertStringArray(value, field, minLength = 1) {
  if (!Array.isArray(value) || value.length < minLength) {
    throw new Error(`Invalid MarginDeck: expected array (>= ${minLength}) for ${field}`);
  }
  for (let i = 0; i < value.length; i += 1) {
    assertNonEmptyString(value[i], `${field}[${i}]`);
  }
}

function validateVisualSpec(visual, bandId) {
  if (!visual || typeof visual !== "object") {
    throw new Error(`Invalid MarginDeck: band "${bandId}" missing visual object`);
  }
  if (!VALID_VISUAL_KINDS.has(visual.kind)) {
    throw new Error(`Invalid MarginDeck: unknown visual.kind "${visual.kind}" in band "${bandId}"`);
  }
  switch (visual.kind) {
    case "metric-strip":
      if (!Array.isArray(visual.items) || visual.items.length === 0) {
        throw new Error(`Invalid metric-strip in band "${bandId}": items required`);
      }
      for (const item of visual.items) {
        assertNonEmptyString(item?.value, `${bandId}.visual.items[].value`);
        assertNonEmptyString(item?.label, `${bandId}.visual.items[].label`);
        if (item.tone !== undefined && item.tone !== "brand" && item.tone !== "neutral") {
          throw new Error(`Invalid metric-strip tone "${item.tone}" in band "${bandId}"`);
        }
      }
      break;
    case "compare-split":
      for (const side of ["left", "right"]) {
        const col = visual[side];
        if (!col || typeof col !== "object") {
          throw new Error(`Invalid compare-split in band "${bandId}": ${side} required`);
        }
        assertNonEmptyString(col.heading, `${bandId}.visual.${side}.heading`);
        if (col.emphasis !== "muted" && col.emphasis !== "brand") {
          throw new Error(`Invalid compare-split emphasis "${col.emphasis}" in band "${bandId}"`);
        }
        assertStringArray(col.points, `${bandId}.visual.${side}.points`);
      }
      break;
    case "step-flow":
      if (!Array.isArray(visual.nodes) || visual.nodes.length === 0) {
        throw new Error(`Invalid step-flow in band "${bandId}": nodes required`);
      }
      for (const node of visual.nodes) {
        assertNonEmptyString(node?.step, `${bandId}.visual.nodes[].step`);
        assertNonEmptyString(node?.title, `${bandId}.visual.nodes[].title`);
        assertNonEmptyString(node?.detail, `${bandId}.visual.nodes[].detail`);
        if (node.tool !== undefined && !["Claude", "Code", "Cowork"].includes(node.tool)) {
          throw new Error(`Invalid step-flow tool "${node.tool}" in band "${bandId}"`);
        }
      }
      break;
    case "matrix-cards":
      if (!Array.isArray(visual.cards) || visual.cards.length === 0) {
        throw new Error(`Invalid matrix-cards in band "${bandId}": cards required`);
      }
      for (const card of visual.cards) {
        assertNonEmptyString(card?.tag, `${bandId}.visual.cards[].tag`);
        assertNonEmptyString(card?.title, `${bandId}.visual.cards[].title`);
        assertNonEmptyString(card?.detail, `${bandId}.visual.cards[].detail`);
      }
      break;
    case "checklist-gate":
      assertNonEmptyString(visual.gateName, `${bandId}.visual.gateName`);
      if (!Array.isArray(visual.criteria) || visual.criteria.length === 0) {
        throw new Error(`Invalid checklist-gate in band "${bandId}": criteria required`);
      }
      for (const item of visual.criteria) {
        assertNonEmptyString(item?.label, `${bandId}.visual.criteria[].label`);
        assertNonEmptyString(item?.signal, `${bandId}.visual.criteria[].signal`);
      }
      break;
    case "loop-diagram":
      assertNonEmptyString(visual.centerLabel, `${bandId}.visual.centerLabel`);
      if (!Array.isArray(visual.stages) || visual.stages.length === 0) {
        throw new Error(`Invalid loop-diagram in band "${bandId}": stages required`);
      }
      for (const stage of visual.stages) {
        assertNonEmptyString(stage?.label, `${bandId}.visual.stages[].label`);
        assertNonEmptyString(stage?.detail, `${bandId}.visual.stages[].detail`);
      }
      break;
    case "case-atlas":
      if (!Array.isArray(visual.clusters) || visual.clusters.length === 0) {
        throw new Error(`Invalid case-atlas in band "${bandId}": clusters required`);
      }
      for (const cluster of visual.clusters) {
        assertNonEmptyString(cluster?.sector, `${bandId}.visual.clusters[].sector`);
        if (!Array.isArray(cluster.items) || cluster.items.length === 0) {
          throw new Error(`Invalid case-atlas cluster "${cluster.sector}" in band "${bandId}": items required`);
        }
        for (const item of cluster.items) {
          assertNonEmptyString(item?.name, `${bandId}.visual.clusters[].items[].name`);
          assertNonEmptyString(item?.proof, `${bandId}.visual.clusters[].items[].proof`);
        }
      }
      if (visual.programs !== undefined) {
        assertStringArray(visual.programs, `${bandId}.visual.programs`);
        if (visual.programsTitle !== undefined) {
          assertNonEmptyString(visual.programsTitle, `${bandId}.visual.programsTitle`);
        }
      }
      break;
  }
}

function assertOptionalProseHash(value, field) {
  if (value === undefined) return;
  if (typeof value !== "string" || !PROSE_HASH_RE.test(value)) {
    throw new Error(
      `Invalid MarginDeck: ${field} must be a 12-char lowercase hex SHA-256 prefix (got ${JSON.stringify(value)})`
    );
  }
}

function validateDeck(deck) {
  if (!deck || typeof deck !== "object") {
    throw new Error("Invalid MarginDeck: expected object");
  }
  assertNonEmptyString(deck.id, "deck.id");
  if (typeof deck.lightOnly !== "boolean") {
    throw new Error("Invalid MarginDeck: deck.lightOnly must be boolean");
  }
  if (deck.requireProseHash !== undefined && typeof deck.requireProseHash !== "boolean") {
    throw new Error("Invalid MarginDeck: deck.requireProseHash must be boolean");
  }
  if (!Array.isArray(deck.bands) || deck.bands.length === 0) {
    throw new Error("Invalid MarginDeck: deck.bands must be a non-empty array");
  }
  const seenIds = new Set();
  const seenStartIds = new Set();
  if (deck.preambleBand !== undefined) {
    const pre = deck.preambleBand;
    if (!pre || typeof pre !== "object") {
      throw new Error("Invalid MarginDeck: preambleBand must be an object");
    }
    assertNonEmptyString(pre.id, "preambleBand.id");
    assertNonEmptyString(pre.kicker, "preambleBand.kicker");
    assertNonEmptyString(pre.title, "preambleBand.title");
    if (pre.caption !== undefined) {
      assertNonEmptyString(pre.caption, "preambleBand.caption");
    }
    assertOptionalProseHash(pre.proseHash, "preambleBand.proseHash");
    seenIds.add(pre.id);
    validateVisualSpec(pre.visual, pre.id);
  }
  for (let i = 0; i < deck.bands.length; i += 1) {
    const band = deck.bands[i];
    if (!band || typeof band !== "object") {
      throw new Error(`Invalid MarginDeck: bands[${i}] must be an object`);
    }
    assertNonEmptyString(band.id, `bands[${i}].id`);
    assertNonEmptyString(band.startId, `bands[${i}].startId`);
    assertNonEmptyString(band.kicker, `bands[${i}].kicker`);
    assertNonEmptyString(band.title, `bands[${i}].title`);
    if (band.caption !== undefined) {
      assertNonEmptyString(band.caption, `bands[${i}].caption`);
    }
    assertOptionalProseHash(band.proseHash, `bands[${i}].proseHash`);
    if (seenIds.has(band.id)) {
      throw new Error(`Invalid MarginDeck: duplicate band id "${band.id}"`);
    }
    if (seenStartIds.has(band.startId)) {
      throw new Error(`Invalid MarginDeck: duplicate startId "${band.startId}"`);
    }
    seenIds.add(band.id);
    seenStartIds.add(band.startId);
    validateVisualSpec(band.visual, band.id);
  }
}

function findTagClose(html, startPos) {
  let quote = null;
  for (let i = startPos; i < html.length; i += 1) {
    const ch = html[i];
    if (quote) {
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === ">") {
      return i;
    }
  }
  throw new Error(`Unclosed HTML tag starting at offset ${startPos}`);
}

function findBalancedElementEnd(html, openPos, tagName) {
  const lowerTag = tagName.toLowerCase();
  const openClose = findTagClose(html, openPos);
  const openTagSlice = html.slice(openPos, openClose + 1);
  if (VOID_TAGS.has(lowerTag) || openTagSlice.endsWith("/>")) {
    return openClose + 1;
  }

  let depth = 1;
  let pos = openClose + 1;
  while (pos < html.length) {
    const nextLt = html.indexOf("<", pos);
    if (nextLt === -1) break;
    if (html.startsWith("<!--", nextLt)) {
      const commentEnd = html.indexOf("-->", nextLt + 4);
      pos = commentEnd === -1 ? html.length : commentEnd + 3;
      continue;
    }
    const tagClose = findTagClose(html, nextLt);
    const rawTag = html.slice(nextLt + 1, tagClose).trim();
    const isClosing = rawTag.startsWith("/");
    const nameMatch = /^\/?\s*([a-zA-Z][a-zA-Z0-9-]*)/.exec(rawTag);
    if (nameMatch && nameMatch[1].toLowerCase() === lowerTag) {
      if (isClosing) {
        depth -= 1;
        if (depth === 0) return tagClose + 1;
      } else if (!rawTag.endsWith("/") && !VOID_TAGS.has(lowerTag)) {
        depth += 1;
      }
    }
    pos = tagClose + 1;
  }
  throw new Error(`Unclosed <${tagName}> starting at offset ${openPos}`);
}

function extractProseRegion(html) {
  const match = /<div\b[^>]*\bclass="[^"]*\bprose\b[^"]*"[^>]*>/i.exec(html);
  if (!match) {
    throw new Error('Could not find <div class="prose"> in HTML');
  }
  const openTagStart = match.index;
  const contentStart = openTagStart + match[0].length;
  const closeTagEnd = findBalancedElementEnd(html, openTagStart, "div");
  const contentEnd = closeTagEnd - "</div>".length;
  if (!html.slice(contentEnd, closeTagEnd).toLowerCase().endsWith("</div>")) {
    throw new Error('Expected </div> closing tag for <div class="prose">');
  }
  return {
    openTagStart,
    contentStart,
    contentEnd,
    closeTagEnd,
    innerHtml: html.slice(contentStart, contentEnd),
  };
}

function stripTagsToPlainText(html) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeProseBlocks(proseInnerHtml) {
  const blocks = [];
  let cursor = 0;

  while (cursor < proseInnerHtml.length) {
    const nextLt = proseInnerHtml.indexOf("<", cursor);
    if (nextLt === -1) {
      const trailing = proseInnerHtml.slice(cursor);
      if (/^\s*$/.test(trailing) && blocks.length > 0) {
        blocks[blocks.length - 1].rawHtml += trailing;
        cursor = proseInnerHtml.length;
        break;
      }
      throw new Error(`Unexpected trailing text outside element block: ${JSON.stringify(trailing)}`);
    }

    const gap = proseInnerHtml.slice(cursor, nextLt);
    if (!/^\s*$/.test(gap)) {
      throw new Error(`Unexpected non-whitespace text node between blocks: ${JSON.stringify(gap)}`);
    }

    if (proseInnerHtml.startsWith("<!--", nextLt)) {
      const commentEnd = proseInnerHtml.indexOf("-->", nextLt + 4);
      if (commentEnd === -1) throw new Error("Unclosed HTML comment in .prose");
      const end = commentEnd + 3;
      blocks.push({
        index: blocks.length,
        tagName: "comment",
        headingId: null,
        headingLevel: null,
        rawHtml: proseInnerHtml.slice(cursor, end),
        plainText: "",
        listItemCount: 0,
        hasTable: false,
      });
      cursor = end;
      continue;
    }

    const tagClose = findTagClose(proseInnerHtml, nextLt);
    const openSlice = proseInnerHtml.slice(nextLt + 1, tagClose);
    const tagMatch = /^([a-zA-Z][a-zA-Z0-9-]*)/.exec(openSlice);
    if (!tagMatch) {
      throw new Error(`Malformed HTML tag in .prose at offset ${nextLt}`);
    }
    const tagName = tagMatch[1].toLowerCase();
    const elementEnd = findBalancedElementEnd(proseInnerHtml, nextLt, tagName);
    const elementHtml = proseInnerHtml.slice(nextLt, elementEnd);
    const rawHtml = proseInnerHtml.slice(cursor, elementEnd);

    let headingLevel = null;
    let headingId = null;
    const hMatch = /^h([2-4])$/.exec(tagName);
    if (hMatch) {
      headingLevel = Number(hMatch[1]);
      const idMatch = /\bid="([^"]+)"/i.exec(openSlice);
      headingId = idMatch ? idMatch[1] : null;
    }

    const listItemCount =
      tagName === "ul" || tagName === "ol" ? (elementHtml.match(/<li\b/gi) || []).length : 0;
    const hasTable = /<table\b/i.test(elementHtml);

    blocks.push({
      index: blocks.length,
      tagName,
      headingId,
      headingLevel,
      rawHtml,
      plainText: stripTagsToPlainText(elementHtml),
      listItemCount,
      hasTable,
    });
    cursor = elementEnd;
  }

  if (blocks.map((b) => b.rawHtml).join("") !== proseInnerHtml) {
    throw new Error("Non-lossless prose tokenization: round-trip mismatch");
  }
  return blocks;
}

function partitionIntoBands(blocks, bandsSpec) {
  const firstHeadingIdx = blocks.findIndex((b) => b.headingLevel !== null);
  if (firstHeadingIdx === -1) {
    throw new Error("No <h2..h4> headings found inside .prose");
  }

  const preambleBlocks = blocks.slice(0, firstHeadingIdx);
  const firstHeading = blocks[firstHeadingIdx];
  if (firstHeading.headingId !== bandsSpec[0].startId) {
    throw new Error(
      `First band startId "${bandsSpec[0].startId}" must match first heading "${firstHeading.headingId}"`
    );
  }

  const headingIndexById = new Map();
  for (let i = 0; i < blocks.length; i += 1) {
    const b = blocks[i];
    if (b.headingLevel === null) continue;
    if (!b.headingId) {
      throw new Error(`Heading block <${b.tagName}> at index ${i} is missing an id attribute`);
    }
    if (headingIndexById.has(b.headingId)) {
      throw new Error(`Duplicate heading id "${b.headingId}" in .prose`);
    }
    headingIndexById.set(b.headingId, i);
  }

  const startIndices = [];
  let prevIdx = -1;
  for (const band of bandsSpec) {
    const idx = headingIndexById.get(band.startId);
    if (idx === undefined) {
      throw new Error(`Band "${band.id}" references missing startId "${band.startId}"`);
    }
    if (idx <= prevIdx) {
      throw new Error(
        `Band "${band.id}" startId "${band.startId}" is out of monotonic order (block ${idx} <= ${prevIdx})`
      );
    }
    startIndices.push(idx);
    prevIdx = idx;
  }

  const slices = bandsSpec.map((spec, i) => {
    const from = startIndices[i];
    const to = i + 1 < startIndices.length ? startIndices[i + 1] : blocks.length;
    const bandBlocks = blocks.slice(from, to);
    const startBlock = bandBlocks[0];
    const leadKind = startBlock.tagName;
    const headingIds = bandBlocks.filter((b) => b.headingId).map((b) => b.headingId);
    return {
      spec,
      leadKind,
      headingIds,
      blocks: bandBlocks,
    };
  });

  return { preambleBlocks, slices };
}

function estimateBlockHeightPx(block, isLast) {
  const len = block.plainText.length;

  if (block.headingLevel === 2) {
    return 52.8 + Math.max(1, Math.ceil(len / 28)) * 32.4 + 6.7 + (isLast ? 0 : 16.8);
  }
  if (block.headingLevel === 3) {
    return 34 + Math.max(1, Math.ceil(len / 34)) * 28 + (isLast ? 0 : 10);
  }
  if (block.headingLevel === 4) {
    return 24.3 + Math.max(1, Math.ceil(len / 38)) * 26.1 + (isLast ? 0 : 7.2);
  }
  if (block.tagName === "figure") {
    return 500 + (isLast ? 0 : 10);
  }
  if (block.tagName === "pre") {
    const lines = Math.max(1, block.rawHtml.split("\n").length);
    return lines * 22 + 34 + (isLast ? 0 : 16);
  }
  if (block.hasTable) {
    const rows = Math.max(2, (block.rawHtml.match(/<tr\b/gi) || []).length);
    return rows * 44 + (isLast ? 0 : 19.2);
  }
  if (block.tagName === "blockquote") {
    return 24 + Math.max(1, Math.ceil(len / 44)) * 29.6 + (isLast ? 0 : 19.2);
  }
  if (block.tagName === "ul" || block.tagName === "ol") {
    const items = [...block.rawHtml.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)];
    let height = 0;
    for (const item of items) {
      const itemLen = stripTagsToPlainText(item[1]).length;
      height += Math.max(1, Math.ceil(itemLen / 43)) * 29.6 + 8;
    }
    return (height || Math.max(1, Math.ceil(len / 43)) * 29.6) + (isLast ? 0 : 16);
  }
  return Math.max(1, Math.ceil(len / 46)) * 29.6 + (isLast ? 0 : 16);
}

function measureProseAndDeriveTier(bandBlocks, spec) {
  let chars = 0;
  let headingCount = 0;
  let paragraphCount = 0;
  let listItemCount = 0;
  let hasTable = false;
  let estimatedProsePx = 0;

  for (let i = 0; i < bandBlocks.length; i += 1) {
    const block = bandBlocks[i];
    chars += block.plainText.length;
    if (block.headingLevel !== null) headingCount += 1;
    if (block.tagName === "p") paragraphCount += 1;
    listItemCount += block.listItemCount;
    if (block.hasTable) hasTable = true;
    estimatedProsePx += estimateBlockHeightPx(block, i === bandBlocks.length - 1);
  }

  estimatedProsePx = Math.round(estimatedProsePx);
  let tier = "L";
  if (estimatedProsePx < spec.tierPolicy.S.maxProsePx) {
    tier = "S";
  } else if (estimatedProsePx < spec.tierPolicy.M.maxProsePx) {
    tier = "M";
  }

  return {
    metrics: {
      chars,
      headingCount,
      paragraphCount,
      listItemCount,
      hasTable,
      estimatedProsePx,
    },
    tier,
  };
}

function estimateCardHeightPx(bandSpec, leadKind, spec) {
  const visual = bandSpec.visual;
  const topOffset = spec.leadTopOffsetPx[leadKind] || 0;
  let bodyPx = 0;

  switch (visual.kind) {
    case "metric-strip": {
      const rows = Math.ceil(visual.items.length / (visual.items.length >= 2 ? 2 : 1));
      bodyPx = rows * 68 + (visual.formula ? 38 : 0);
      break;
    }
    case "compare-split": {
      const maxPts = Math.max(visual.left.points.length, visual.right.points.length);
      bodyPx = 56 + maxPts * 34 + (visual.verdict ? 36 : 0);
      break;
    }
    case "step-flow":
      bodyPx = visual.nodes.length * 64 + (visual.outcome ? 40 : 0);
      break;
    case "matrix-cards":
      bodyPx = visual.cards.length * 76 + (visual.summary ? 40 : 0);
      break;
    case "checklist-gate":
      bodyPx = 46 + visual.criteria.length * 48 + (visual.antiSignal ? 42 : 0);
      break;
    case "loop-diagram":
      bodyPx = 128 + visual.stages.length * 52 + (visual.exitRule ? 38 : 0);
      break;
    case "case-atlas": {
      const clustersPx = visual.clusters.reduce((sum, c) => sum + 32 + c.items.length * 44, 0);
      const programsPx = visual.programs?.length ? 26 + visual.programs.length * 30 : 0;
      bodyPx = clustersPx + programsPx;
      break;
    }
  }

  const headerPx = 56;
  const captionPx = bandSpec.caption ? 44 : 0;
  const cardPx = Math.round(headerPx + bodyPx + captionPx + 24);
  return { cardPx, effectiveColumnPx: cardPx + topOffset };
}

function renderVisualBody(visual) {
  switch (visual.kind) {
    case "metric-strip": {
      const tiles = visual.items
        .map((item) => {
          const toneClass = item.tone === "brand" ? " mg-stat--brand" : "";
          return `<div class="mg-stat${toneClass}"><div class="mg-stat-val">${escapeHtml(item.value)}</div><div class="mg-stat-lbl">${escapeHtml(item.label)}</div></div>`;
        })
        .join("");
      const formula = visual.formula
        ? `<div class="mg-formula"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h10M9.5 4.5L13 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${escapeHtml(visual.formula)}</span></div>`
        : "";
      return `<div class="mg-grid mg-grid-2 mg-grid-auto">${tiles}</div>${formula}`;
    }

    case "compare-split": {
      const renderCol = (col) => {
        const cls = col.emphasis === "brand" ? "mg-col mg-col--brand" : "mg-col mg-col--muted";
        const pts = col.points
          .map((pt) => `<li class="mg-col-pt">${escapeHtml(pt)}</li>`)
          .join("");
        return `<div class="${cls}"><div class="mg-col-head">${escapeHtml(col.heading)}</div><ul class="mg-col-list">${pts}</ul></div>`;
      };
      const verdict = visual.verdict
        ? `<div class="mg-bridge"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.8 7.2l1.6 1.6 3-3.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${escapeHtml(visual.verdict)}</span></div>`
        : "";
      return `<div class="mg-grid mg-grid-2">${renderCol(visual.left)}${renderCol(visual.right)}</div>${verdict}`;
    }

    case "step-flow": {
      const rows = visual.nodes
        .map((node, i) => {
          const isLast = i === visual.nodes.length - 1;
          const tool = node.tool ? `<span class="mg-tool">${escapeHtml(node.tool)}</span>` : "";
          const spine = `<div class="mg-step-rail" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="6.5" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.6"/><circle cx="9" cy="9" r="2.5" fill="var(--brand)"/></svg>${isLast ? "" : '<span class="mg-step-line"></span>'}</div>`;
          return `<div class="mg-step-row">${spine}<div class="mg-step-content"><div class="mg-step-top"><span class="mg-step-code">${escapeHtml(node.step)}</span><span class="mg-step-title">${escapeHtml(node.title)}</span>${tool}</div><div class="mg-step-detail">${escapeHtml(node.detail)}</div></div></div>`;
        })
        .join("");
      const outcome = visual.outcome
        ? `<div class="mg-bridge"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${escapeHtml(visual.outcome)}</span></div>`
        : "";
      return `<div class="mg-flow">${rows}</div>${outcome}`;
    }

    case "matrix-cards": {
      const cards = visual.cards
        .map((card) => {
          const cls = card.accent ? "mg-mcard mg-mcard--accent" : "mg-mcard";
          const metric = card.metric ? `<span class="mg-chip">${escapeHtml(card.metric)}</span>` : "";
          return `<div class="${cls}"><div class="mg-mcard-top"><span class="mg-tag">${escapeHtml(card.tag)}</span>${metric}</div><div class="mg-mcard-title">${escapeHtml(card.title)}</div><div class="mg-mcard-detail">${escapeHtml(card.detail)}</div></div>`;
        })
        .join("");
      const summary = visual.summary
        ? `<div class="mg-bridge"><span>${escapeHtml(visual.summary)}</span></div>`
        : "";
      return `<div class="mg-grid mg-grid-auto">${cards}</div>${summary}`;
    }

    case "checklist-gate": {
      const highlight = visual.metricHighlight
        ? `<span class="mg-chip mg-chip--brand">${escapeHtml(visual.metricHighlight)}</span>`
        : "";
      const header = `<div class="mg-gate-head"><span class="mg-gate-name">${escapeHtml(visual.gateName)}</span>${highlight}</div>`;
      const rows = visual.criteria
        .map(
          (c) =>
            `<div class="mg-gate-row"><svg class="mg-check-svg" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="4" fill="var(--brand-soft)" stroke="var(--brand-line)"/><path d="M4.6 8.2l2.2 2.2 4.6-4.8" fill="none" stroke="var(--brand)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="mg-gate-text"><span class="mg-gate-label">${escapeHtml(c.label)}</span><span class="mg-gate-signal">${escapeHtml(c.signal)}</span></div></div>`
        )
        .join("");
      const anti = visual.antiSignal
        ? `<div class="mg-anti"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1.8L13 12H1L7 1.8z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M7 5.5v3M7 10.2h.01" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span>${escapeHtml(visual.antiSignal)}</span></div>`
        : "";
      return `${header}<div class="mg-gate-list">${rows}</div>${anti}`;
    }

    case "loop-diagram": {
      const loopSvg = `<svg class="mg-svg mg-loop-svg" viewBox="0 0 280 108" role="img" aria-label="${escapeHtml(visual.centerLabel)}">
        <rect x="64" y="34" width="152" height="40" rx="20" fill="var(--brand-soft)" stroke="var(--brand-line)" stroke-width="1.2"/>
        <path d="M 86 24 C 122 8, 158 8, 194 24" fill="none" stroke="var(--brand)" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M 190 21 L 196 25 L 189 27" fill="none" stroke="var(--brand)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 194 84 C 158 100, 122 100, 86 84" fill="none" stroke="var(--brand)" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M 90 87 L 84 83 L 91 81" fill="none" stroke="var(--brand)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="48" cy="54" r="14" fill="var(--paper)" stroke="var(--line-strong)" stroke-width="1.2"/>
        <text x="48" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="var(--brand)">IN</text>
        <circle cx="232" cy="54" r="14" fill="var(--paper)" stroke="var(--line-strong)" stroke-width="1.2"/>
        <text x="232" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="var(--brand)">OUT</text>
        <text x="140" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">${escapeHtml(visual.centerLabel)}</text>
      </svg>`;
      const stages = visual.stages
        .map(
          (st, idx) =>
            `<div class="mg-loop-row"><span class="mg-loop-num">0${idx + 1}</span><div><div class="mg-loop-label">${escapeHtml(st.label)}</div><div class="mg-loop-detail">${escapeHtml(st.detail)}</div></div></div>`
        )
        .join("");
      const exit = visual.exitRule
        ? `<div class="mg-bridge"><span>${escapeHtml(visual.exitRule)}</span></div>`
        : "";
      return `${loopSvg}<div class="mg-loop-stages">${stages}</div>${exit}`;
    }

    case "case-atlas": {
      const clusters = visual.clusters
        .map((cl) => {
          const items = cl.items
            .map(
              (item) =>
                `<div class="mg-case-item"><span class="mg-case-name">${escapeHtml(item.name)}</span><span class="mg-case-proof">${escapeHtml(item.proof)}</span></div>`
            )
            .join("");
          return `<div class="mg-cluster"><div class="mg-cluster-head">${escapeHtml(cl.sector)}</div><div class="mg-cluster-items">${items}</div></div>`;
        })
        .join("");
      const programs = visual.programs?.length
        ? `<div class="mg-programs">${
            visual.programsTitle
              ? `<div class="mg-cluster-head">${escapeHtml(visual.programsTitle)}</div>`
              : ""
          }${visual.programs
            .map((p) => `<div class="mg-program-row">${escapeHtml(p)}</div>`)
            .join("")}</div>`
        : "";
      return `<div class="mg-atlas">${clusters}${programs}</div>`;
    }
  }
}

function renderVisualCard(bandSpec, tier) {
  const bodyHtml = renderVisualBody(bandSpec.visual);
  const captionHtml = bandSpec.caption
    ? `<figcaption class="mg-caption">${escapeHtml(bandSpec.caption)}</figcaption>`
    : "";

  const rendered = `<aside class="band-aside" aria-label="${escapeHtml(bandSpec.title)}"><figure class="mg-card mg-card--${tier}" data-tier="${tier}"><div class="mg-card-inner"><div class="mg-head"><div class="mg-kicker">${escapeHtml(bandSpec.kicker)}</div><div class="mg-title">${escapeHtml(bandSpec.title)}</div></div><div class="mg-body mg-body--${bandSpec.visual.kind}">${bodyHtml}</div>${captionHtml}</div></figure></aside>`;

  if (/<h[1-6]\b/i.test(rendered)) {
    throw new Error(`Card "${bandSpec.id}" emitted forbidden <h1..h6> tag`);
  }
  return rendered;
}

function buildKamiSurfaceCss() {
  return `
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
      --read-serif: "Source Han Serif SC", "Source Han Serif CN", "Noto Serif CJK SC", "Noto Serif SC", "Songti SC", "STSong", "SimSun", "Iowan Old Style", Georgia, serif;
    }
    body { font-family: var(--read-serif); }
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
    }`;
}

function buildMarginBandsCss(spec, { applyKamiSurface = false } = {}) {
  const kamiCss = applyKamiSurface ? `${buildKamiSurfaceCss()}\n` : "";
  return `${kamiCss}
    :root {
      --ui-sans: ui-sans-serif, system-ui, "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", sans-serif;
      --rail-gap: ${spec.railGapCompactPx}px;
      --rail-max: ${spec.railMaxPx}px;
      --card-shadow: 0 1px 2px color-mix(in srgb, #111 4%, transparent);
    }
    .prose-preamble { max-width: var(--read); }
    .prose-preamble > :last-child { margin-bottom: 0; }
    .prose-band { display: block; }
    .band-prose { min-width: 0; }
    .band-prose > :last-child { margin-bottom: 0; }
    .band-aside {
      min-width: 0;
      margin: 1.2em 0 1.8em;
      font-family: var(--ui-sans);
      font-size: 13px;
      line-height: 1.5;
      color: var(--ink);
    }
    .prose .band-aside :is(p, ul, ol) { margin: 0; padding: 0; list-style: none; }
    .prose .band-aside figure.mg-card { margin: 0; }
    .mg-card {
      margin: 0;
      background: var(--paper);
      border: 1px solid var(--line-strong);
      border-top: 2px solid var(--brand);
      border-radius: 12px;
      box-shadow: var(--card-shadow);
    }
    .mg-card-inner {
      container-type: inline-size;
      container-name: mg-card;
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .mg-head { display: flex; flex-direction: column; gap: 3px; border-bottom: 1px solid var(--line); padding-bottom: 9px; }
    .mg-kicker { font-size: 11.5px; font-weight: 700; letter-spacing: .04em; color: var(--brand); text-transform: uppercase; }
    .mg-title { font-size: 14px; font-weight: 700; line-height: 1.35; color: var(--ink); }
    .mg-body { display: flex; flex-direction: column; gap: 8px; }
    .mg-caption { font-size: 12px; line-height: 1.5; color: var(--muted); border-top: 1px dashed var(--line-strong); padding-top: 8px; }
    .mg-svg { display: block; width: 100%; height: auto; }
    .mg-grid { display: grid; grid-template-columns: 1fr; gap: 8px; }
    @container mg-card (min-width: 290px) { .mg-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @container mg-card (min-width: 520px) { .mg-grid-auto { grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); } }
    .mg-stat {
      padding: 9px 10px;
      background: var(--bg);
      border: 1px solid var(--line);
      border-radius: 8px;
    }
    .mg-stat--brand { background: var(--brand-soft); border-color: var(--brand-line); }
    .mg-stat-val { font-size: 16px; font-weight: 700; line-height: 1.25; color: var(--ink); }
    .mg-stat--brand .mg-stat-val { color: var(--brand); }
    .mg-stat-lbl { margin-top: 2px; font-size: 12px; color: var(--muted); line-height: 1.35; }
    .mg-formula, .mg-bridge, .mg-anti {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 7px 10px;
      border-radius: 8px;
      font-size: 12px;
      line-height: 1.4;
    }
    .mg-formula, .mg-bridge { background: var(--brand-soft); border: 1px solid var(--brand-line); color: var(--ink); }
    .mg-formula svg, .mg-bridge svg { color: var(--brand); flex: 0 0 auto; }
    .mg-anti { background: var(--wash); border: 1px solid var(--line-strong); color: var(--ink); }
    .mg-anti svg { color: #9a5b13; flex: 0 0 auto; }
    .mg-col { padding: 9px 10px; border-radius: 8px; border: 1px solid var(--line); background: var(--bg); }
    .mg-col--brand { background: var(--brand-soft); border-color: var(--brand-line); }
    .mg-col-head { font-size: 12px; font-weight: 700; color: var(--ink); margin-bottom: 5px; }
    .mg-col--brand .mg-col-head { color: var(--brand); }
    .mg-col-list { display: flex; flex-direction: column; gap: 4px; }
    .mg-col-pt { position: relative; padding-left: 11px; font-size: 12px; color: var(--ink); line-height: 1.4; }
    .mg-col-pt::before { content: ""; position: absolute; left: 0; top: 7px; width: 4px; height: 4px; border-radius: 99px; background: var(--muted); }
    .mg-col--brand .mg-col-pt::before { background: var(--brand); }
    .mg-flow { display: flex; flex-direction: column; }
    .mg-step-row { display: grid; grid-template-columns: 18px minmax(0, 1fr); gap: 9px; }
    .mg-step-rail { display: flex; flex-direction: column; align-items: center; }
    .mg-step-line { width: 1.5px; flex: 1 1 auto; min-height: 10px; background: var(--brand-line); margin: 2px 0; }
    .mg-step-content { padding-bottom: 10px; min-width: 0; }
    .mg-step-row:last-child .mg-step-content { padding-bottom: 0; }
    .mg-step-top { display: flex; flex-wrap: wrap; align-items: baseline; gap: 5px; }
    .mg-step-code { font-size: 11px; font-weight: 700; color: var(--brand); }
    .mg-step-title { font-size: 12.5px; font-weight: 700; color: var(--ink); }
    .mg-tool, .mg-tag, .mg-chip {
      display: inline-flex;
      align-items: center;
      padding: 1px 6px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      border: 1px solid var(--line-strong);
      background: var(--paper);
      color: var(--muted);
    }
    .mg-chip--brand { background: var(--brand-soft); border-color: var(--brand-line); color: var(--brand); }
    .mg-step-detail { margin-top: 2px; font-size: 12px; color: var(--muted); line-height: 1.45; }
    .mg-mcard { padding: 9px 10px; border-radius: 8px; border: 1px solid var(--line); background: var(--bg); }
    .mg-mcard--accent { background: var(--brand-soft); border-color: var(--brand-line); }
    .mg-mcard-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 4px; }
    .mg-mcard--accent .mg-tag { border-color: var(--brand-line); color: var(--brand); }
    .mg-mcard-title { font-size: 12.5px; font-weight: 700; color: var(--ink); line-height: 1.35; }
    .mg-mcard-detail { margin-top: 3px; font-size: 12px; color: var(--muted); line-height: 1.45; }
    .mg-gate-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .mg-gate-name { font-size: 12px; font-weight: 700; color: var(--muted); }
    .mg-gate-list { display: flex; flex-direction: column; gap: 7px; }
    .mg-gate-row { display: grid; grid-template-columns: 16px minmax(0, 1fr); gap: 8px; align-items: start; }
    .mg-check-svg { margin-top: 2px; }
    .mg-gate-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
    .mg-gate-label { font-size: 12.5px; font-weight: 600; color: var(--ink); line-height: 1.35; }
    .mg-gate-signal { font-size: 12px; color: var(--muted); line-height: 1.4; }
    .mg-loop-svg { max-height: 112px; }
    .mg-loop-stages { display: flex; flex-direction: column; gap: 7px; }
    .mg-loop-row { display: grid; grid-template-columns: 24px minmax(0, 1fr); gap: 8px; align-items: start; padding: 6px 8px; border-radius: 8px; background: var(--bg); border: 1px solid var(--line); }
    .mg-loop-num { font-size: 11px; font-weight: 700; color: var(--brand); padding-top: 2px; }
    .mg-loop-label { font-size: 12.5px; font-weight: 700; color: var(--ink); line-height: 1.35; }
    .mg-loop-detail { font-size: 12px; color: var(--muted); line-height: 1.4; }
    .mg-atlas { display: flex; flex-direction: column; gap: 8px; }
    .mg-cluster { padding: 8px 10px; border-radius: 8px; background: var(--bg); border: 1px solid var(--line); }
    .mg-cluster-head { font-size: 11.5px; font-weight: 700; color: var(--brand); margin-bottom: 5px; }
    .mg-cluster-items { display: flex; flex-direction: column; gap: 5px; }
    .mg-case-item { display: flex; flex-direction: column; gap: 1px; font-size: 12px; line-height: 1.4; }
    .mg-case-name { font-weight: 700; color: var(--ink); }
    .mg-case-proof { color: var(--muted); }
    .mg-programs { padding: 8px 10px; border-radius: 8px; background: var(--brand-soft); border: 1px solid var(--brand-line); }
    .mg-program-row { font-size: 12px; color: var(--ink); line-height: 1.45; margin-top: 3px; }
    @media (min-width: ${spec.railBreakpointPx}px) {
      .main { padding: 28px ${spec.mainPadCompactRightPx}px 120px ${spec.mainPadCompactLeftPx}px; }
      .doc { max-width: calc(var(--read) + var(--rail-gap) + var(--rail-max)); }
      .crumb, .head, .foot, .prose-preamble { max-width: var(--read); }
      .prose-band {
        display: grid;
        grid-template-columns: var(--read) minmax(0, 1fr);
        column-gap: var(--rail-gap);
        align-items: stretch;
      }
      .band-prose { grid-column: 1; }
      .band-aside { grid-column: 2; margin: 0; }
      .prose-band[data-band-lead="preamble"] > .band-aside { padding-top: ${spec.leadTopOffsetPx.preamble}px; }
      .prose-band[data-band-lead="h2"] > .band-aside { padding-top: ${spec.leadTopOffsetPx.h2}px; }
      .prose-band[data-band-lead="h3"] > .band-aside { padding-top: ${spec.leadTopOffsetPx.h3}px; }
      .prose-band[data-band-lead="h4"] > .band-aside { padding-top: ${spec.leadTopOffsetPx.h4}px; }
      .mg-card { position: sticky; top: calc(var(--top-h) + 20px); }
    }
    @media (min-width: ${spec.desktopWidePx}px) {
      :root { --rail-gap: ${spec.railGapDesktopPx}px; }
      .main { padding: 28px ${spec.mainPadDesktopPx}px 120px ${spec.mainPadDesktopPx}px; }
    }
    @media (min-width: ${spec.ultraWidePx}px) {
      :root { --rail-gap: ${spec.railGapWidePx}px; }
    }
  `.trimEnd();
}

function stripDarkTheme(html) {
  let next = html.replace(/\n?\s*html\[data-theme="dark"\]\s*\{[\s\S]*?\n\s*\}/g, "");
  next = next.replace(/\n?\s*<button\b[^>]*\bid="theme"[^>]*>[\s\S]*?<\/button>/gi, "");
  next = next.replace(
    /\n?\s*const themeBtn = document\.getElementById\('theme'\);[\s\S]*?localStorage\.setItem\('[^']+-theme', root\.dataset\.theme\);\s*\}\);/g,
    ""
  );
  if (/data-theme="dark"|\bid="theme"|prefers-color-scheme:\s*dark/i.test(next)) {
    throw new Error("Dark-mode residue remained after stripDarkTheme()");
  }
  return next;
}

function extractHeadings(html) {
  const out = [];
  const re = /<h([2-4])([^>]*)>([\s\S]*?)<\/h\1>/gi;
  for (const match of html.matchAll(re)) {
    const idMatch = /\bid="([^"]+)"/i.exec(match[2]);
    if (!idMatch) continue;
    out.push({
      level: Number(match[1]),
      id: idMatch[1],
      text: stripTagsToPlainText(match[3]),
    });
  }
  return out;
}

function extractBandAsides(proseHtml) {
  const asides = [];
  const re = /<aside\b[^>]*\bclass="[^"]*\bband-aside\b[^"]*"[^>]*>/gi;
  let match;
  while ((match = re.exec(proseHtml)) !== null) {
    const end = findBalancedElementEnd(proseHtml, match.index, "aside");
    asides.push({ start: match.index, end, html: proseHtml.slice(match.index, end) });
    re.lastIndex = end;
  }
  return asides;
}

function unwrapProseBands(publishedProseInnerHtml) {
  let cursor = 0;
  const asides = extractBandAsides(publishedProseInnerHtml);
  let withoutAsides = "";
  for (const aside of asides) {
    withoutAsides += publishedProseInnerHtml.slice(cursor, aside.start);
    cursor = aside.end;
  }
  withoutAsides += publishedProseInnerHtml.slice(cursor);

  const wrapperOpenRe =
    /<div class="prose-preamble">|<section class="prose-band"[^>]*>|<div class="band-prose">/gi;
  let pos = 0;
  let out = "";
  while (pos < withoutAsides.length) {
    wrapperOpenRe.lastIndex = pos;
    const m = wrapperOpenRe.exec(withoutAsides);
    if (!m) {
      out += withoutAsides.slice(pos);
      break;
    }
    out += withoutAsides.slice(pos, m.index);
    const tag = m[0].startsWith("<section") ? "section" : "div";
    const end = findBalancedElementEnd(withoutAsides, m.index, tag);
    const closeTag = `</${tag}>`;
    const inner = withoutAsides.slice(m.index + m[0].length, end - closeTag.length);
    if (tag === "section") {
      out += unwrapProseBands(inner);
    } else {
      out += inner;
    }
    pos = end;
  }
  return out;
}

function extractImgAlts(bandBlocks) {
  const alts = [];
  for (const block of bandBlocks) {
    for (const match of block.rawHtml.matchAll(/<img\b[^>]*\balt=(?:"([^"]*)"|'([^']*)')/gi)) {
      const text = stripTagsToPlainText(match[1] ?? match[2] ?? "");
      if (text) alts.push(text);
    }
  }
  return alts;
}

function computeProseHash(proseText, imgAlts) {
  const payload = imgAlts.length > 0 ? `${proseText}\n${imgAlts.join("\n")}` : proseText;
  return createHash("sha256").update(payload, "utf8").digest("hex").slice(0, 12);
}

function extractCardBodyText(asideHtml) {
  const cleaned = asideHtml
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ")
    .replace(/<div class="mg-kicker">[\s\S]*?<\/div>/gi, " ")
    .replace(/<span class="mg-loop-num">[\s\S]*?<\/span>/gi, " ");
  return stripTagsToPlainText(cleaned.replace(/<[^>]+>/g, " "));
}

function findUngroundedTokens(bandBlocks, imgAlts, cardText) {
  const haystack = `${bandBlocks
    .map((b) => stripTagsToPlainText(b.rawHtml.replace(/<[^>]+>/g, " ")))
    .filter(Boolean)
    .join("\n")}\n${imgAlts.join("\n")}`.toLowerCase();

  const english = [];
  const seenEnglish = new Set();
  for (const match of cardText.matchAll(/\b[A-Za-z](?:[A-Za-z0-9/-]*[A-Za-z0-9])?\b/g)) {
    const token = match[0];
    if (token.length < 3) continue;
    const lower = token.toLowerCase();
    if (seenEnglish.has(lower)) continue;
    seenEnglish.add(lower);
    if (haystack.includes(lower)) continue;
    const parts = lower.split("/").filter((part) => part.length >= 2);
    if (parts.length > 1 && parts.every((part) => haystack.includes(part))) continue;
    english.push(token);
  }

  const numbers = [];
  const seenNumbers = new Set();
  for (const match of cardText.matchAll(/(?<![A-Za-z0-9])\d+(?:[.,]\d+)?%?(?![A-Za-z0-9])/g)) {
    const token = match[0];
    if (/^0\d$/.test(token)) continue;
    if (seenNumbers.has(token)) continue;
    seenNumbers.add(token);
    const normalized = token.replaceAll(",", "");
    if (haystack.includes(token.toLowerCase()) || haystack.includes(normalized.toLowerCase())) {
      continue;
    }
    numbers.push(token);
  }

  return { english, numbers };
}

function resolveBandEntry({ bandSpec, bandBlocks, startId, leadKind, headingIds, requireProseHash }) {
  const proseText = bandBlocks
    .map((b) => b.plainText)
    .filter(Boolean)
    .join("\n");
  const imgAlts = extractImgAlts(bandBlocks);
  const proseHash = computeProseHash(proseText, imgAlts);

  if (requireProseHash && bandSpec.proseHash === undefined) {
    throw new Error(`Band "${bandSpec.id}" is missing proseHash (current: "${proseHash}")`);
  }
  if (bandSpec.proseHash !== undefined && bandSpec.proseHash !== proseHash) {
    throw new Error(
      `Band "${bandSpec.id}" proseHash mismatch: deck has "${bandSpec.proseHash}", prose is "${proseHash}"; review card accuracy before re-stamping`
    );
  }

  const { metrics, tier } = measureProseAndDeriveTier(bandBlocks, MARGIN_LAYOUT_SPEC);
  const { cardPx, effectiveColumnPx } = estimateCardHeightPx(
    bandSpec,
    leadKind,
    MARGIN_LAYOUT_SPEC
  );
  const policy = MARGIN_LAYOUT_SPEC.tierPolicy[tier];
  const maxAllowed = Math.max(
    metrics.estimatedProsePx * policy.maxOverhangRatio,
    metrics.estimatedProsePx + 45
  );
  if (cardPx < policy.minCardPx * 0.8) {
    throw new Error(
      `Band "${bandSpec.id}" (${tier}) estimated card height ${cardPx}px is below tier floor ${policy.minCardPx}px`
    );
  }
  if (cardPx > policy.maxCardPx * 1.05 || effectiveColumnPx > maxAllowed + 80) {
    throw new Error(
      `Band "${bandSpec.id}" (${tier}) estimated card height ${cardPx}px (col ${effectiveColumnPx}px) overhangs prose ${metrics.estimatedProsePx}px`
    );
  }

  const asideHtml = renderVisualCard(bandSpec, tier);
  const cardText = extractCardBodyText(asideHtml);
  const ungroundedTokens = findUngroundedTokens(bandBlocks, imgAlts, cardText);
  const proseHtml = bandBlocks.map((b) => b.rawHtml).join("");
  const startAttrs = startId
    ? ` data-start-id="${escapeHtml(startId)}" data-tier="${tier}" data-band-lead="${leadKind}" aria-labelledby="${escapeHtml(startId)}"`
    : ` data-tier="${tier}" data-band-lead="${leadKind}"`;
  const sectionHtml = `<section class="prose-band" data-band-id="${escapeHtml(bandSpec.id)}"${startAttrs}><div class="band-prose">${proseHtml}</div>${asideHtml}</section>`;

  return {
    sectionHtml,
    tier,
    summary: {
      id: bandSpec.id,
      startId,
      leadKind,
      headingIds,
      proseHash,
      proseText,
      imgAlts,
      cardText,
      ungroundedTokens,
      prose: metrics,
      tier,
      estimatedCardPx: cardPx,
      heightRatio: Math.round((cardPx / Math.max(1, metrics.estimatedProsePx)) * 100) / 100,
    },
  };
}

export function applyMarginBands(html, deck) {
  validateDeck(deck);

  let next = deck.lightOnly ? stripDarkTheme(html) : html;
  const proseRegion = extractProseRegion(next);
  const blocks = tokenizeProseBlocks(proseRegion.innerHtml);
  const { preambleBlocks, slices } = partitionIntoBands(blocks, deck.bands);

  const tiers = { S: 0, M: 0, L: 0 };
  const bandSummaries = [];
  let bandsHtml = "";
  const requireProseHash = deck.requireProseHash === true;

  if (preambleBlocks.length > 0 && deck.preambleBand) {
    const resolved = resolveBandEntry({
      bandSpec: deck.preambleBand,
      bandBlocks: preambleBlocks,
      startId: null,
      leadKind: "preamble",
      headingIds: [],
      requireProseHash,
    });
    tiers[resolved.tier] += 1;
    bandsHtml += resolved.sectionHtml;
    bandSummaries.push(resolved.summary);
  } else if (preambleBlocks.length > 0) {
    bandsHtml += `<div class="prose-preamble">${preambleBlocks.map((b) => b.rawHtml).join("")}</div>`;
  }

  for (const slice of slices) {
    const resolved = resolveBandEntry({
      bandSpec: slice.spec,
      bandBlocks: slice.blocks,
      startId: slice.spec.startId,
      leadKind: slice.leadKind,
      headingIds: slice.headingIds,
      requireProseHash,
    });
    tiers[resolved.tier] += 1;
    bandsHtml += resolved.sectionHtml;
    bandSummaries.push(resolved.summary);
  }

  next =
    next.slice(0, proseRegion.contentStart) +
    bandsHtml +
    next.slice(proseRegion.contentEnd);

  const styleCloseIdx = next.lastIndexOf("</style>");
  if (styleCloseIdx === -1) {
    throw new Error("Could not find </style> in HTML");
  }
  const applyKamiSurface = deck.lightOnly && !/--bg:\s*#f5f4ed/.test(next);
  const marginCss = buildMarginBandsCss(MARGIN_LAYOUT_SPEC, { applyKamiSurface });
  next = `${next.slice(0, styleCloseIdx)}\n${marginCss}\n  ${next.slice(styleCloseIdx)}`;

  const audit = auditPublishedMarginBands(next, html);
  if (!audit.headingsExactMatch) {
    throw new Error("Margin band transform violated 1:1 heading parity");
  }
  if (!audit.cardHeadingsAbsent) {
    throw new Error("Margin band transform leaked <h1..h6> or colliding heading id into .band-aside");
  }
  if (!audit.hiddenHeadingsAbsent) {
    throw new Error("Margin band transform hid headings or prose with display:none");
  }
  if (!audit.proseByteExact) {
    throw new Error("Margin band transform violated byte-exact prose preservation");
  }
  if (deck.lightOnly && audit.hasDarkMode) {
    throw new Error("Margin band transform left dark-mode tokens in lightOnly guide");
  }
  if (!audit.proseCssIntact) {
    throw new Error("Margin band transform altered required .prose typography CSS rules");
  }

  return {
    html: next,
    report: {
      deckId: deck.id,
      hasPreamble: preambleBlocks.length > 0,
      bandCount: bandSummaries.length,
      headingCount: audit.headingCount,
      blockCount: blocks.length,
      tiers,
      lightOnlyApplied: deck.lightOnly,
      bands: bandSummaries,
    },
  };
}

export function auditPublishedMarginBands(publishedHtml, sourceHtml) {
  const sourceHeadings = extractHeadings(sourceHtml);
  const publishedHeadings = extractHeadings(publishedHtml);
  const headingsExactMatch =
    sourceHeadings.length === publishedHeadings.length &&
    sourceHeadings.every(
      (h, i) =>
        h.level === publishedHeadings[i].level &&
        h.id === publishedHeadings[i].id &&
        h.text === publishedHeadings[i].text
    );

  const sourceProse = extractProseRegion(sourceHtml);
  const publishedProse = extractProseRegion(publishedHtml);
  const asides = extractBandAsides(publishedProse.innerHtml);
  const sourceIds = new Set(sourceHeadings.map((h) => h.id));

  let cardHeadingsAbsent = true;
  for (const aside of asides) {
    if (/<h[1-6]\b/i.test(aside.html)) {
      cardHeadingsAbsent = false;
      break;
    }
    for (const m of aside.html.matchAll(/\bid="([^"]+)"/gi)) {
      if (sourceIds.has(m[1])) {
        cardHeadingsAbsent = false;
        break;
      }
    }
    if (!cardHeadingsAbsent) break;
  }

  const hiddenRuleRe =
    /(?:\.band-prose|\.prose-band|\.prose\s+h[2-4]|\[data-band-id\])[^{}]*\{[^}]*display\s*:\s*none/i;
  const hiddenHeadingsAbsent = !hiddenRuleRe.test(publishedHtml);

  const unwrapped = unwrapProseBands(publishedProse.innerHtml);
  const proseByteExact = unwrapped === sourceProse.innerHtml;

  const hasDarkMode = /data-theme="dark"|\bid="theme"|prefers-color-scheme:\s*dark/i.test(publishedHtml);

  const proseCssIntact =
    /--bg:\s*#f5f4ed/.test(publishedHtml) &&
    /--read-serif:\s*"Source Han Serif SC"/.test(publishedHtml) &&
    /\.prose :is\(h2, h3, h4\) \{[\s\S]*?ui-sans-serif/.test(publishedHtml) &&
    /\.prose h2 \{[\s\S]*?font-size: 24px;[\s\S]*?font-weight: 700;/.test(publishedHtml) &&
    /\.prose h3 \{[\s\S]*?font-size: 20px;[\s\S]*?font-weight: 700;/.test(publishedHtml) &&
    /\.prose h4 \{[\s\S]*?font-size: 18px;[\s\S]*?font-weight: 600;/.test(publishedHtml) &&
    /\.prose \{[\s\S]*?font-family:\s*var\(--read-serif\);[\s\S]*?font-size: 16px;/.test(publishedHtml);

  const tiers = { S: 0, M: 0, L: 0 };
  for (const m of publishedProse.innerHtml.matchAll(/<section\b[^>]*\bdata-tier="(S|M|L)"/gi)) {
    tiers[m[1]] += 1;
  }

  return {
    headingCount: publishedHeadings.length,
    headingsExactMatch,
    cardHeadingsAbsent,
    hiddenHeadingsAbsent,
    proseByteExact,
    hasDarkMode,
    proseCssIntact,
    tiers,
  };
}

export function evaluateMarginGeometryInBrowser(spec) {
  const viewportWidth = window.innerWidth;
  const layoutMode = viewportWidth >= spec.railBreakpointPx ? "rail" : "inline";
  const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
  const rootBgColor = getComputedStyle(document.body).backgroundColor;
  const hasThemeButton = document.getElementById("theme") !== null;

  const spyLinks = [...document.querySelectorAll("[data-spy-link]")];
  let visibleSpyTargets = 0;
  for (const link of spyLinks) {
    const href = link.getAttribute("href") || "";
    if (!href.startsWith("#")) continue;
    const target = document.getElementById(href.slice(1));
    if (!target || target.closest(".band-aside")) continue;
    const rect = target.getBoundingClientRect();
    if (rect.height > 0 && rect.width > 0) visibleSpyTargets += 1;
  }

  const bandEls = [...document.querySelectorAll(".prose-band")];
  const bands = [];
  const overlaps = [];
  const heightViolations = [];
  let proseMeasureOk = bandEls.length > 0;

  const byTier = { S: [], M: [], L: [] };
  let prevCardRect = null;

  for (const bandEl of bandEls) {
    const id = bandEl.dataset.bandId || "";
    const tier = bandEl.dataset.tier || "M";
    const proseEl = bandEl.querySelector(".band-prose");
    const asideEl = bandEl.querySelector(".band-aside");
    const cardEl = bandEl.querySelector(".mg-card");
    if (!proseEl || !asideEl || !cardEl) {
      overlaps.push(`${id}: missing .band-prose/.band-aside/.mg-card`);
      continue;
    }

    const proseRect = proseEl.getBoundingClientRect();
    const cardRect = cardEl.getBoundingClientRect();
    const prosePx = Math.round(proseRect.height);
    const cardPx = Math.round(cardRect.height);
    const ratio = Math.round((cardPx / Math.max(1, prosePx)) * 100) / 100;

    bands.push({ id, tier, prosePx, cardPx, ratio });
    if (byTier[tier]) byTier[tier].push(cardPx);

    if (layoutMode === "rail") {
      if (Math.abs(Math.round(proseRect.width) - spec.proseWidthPx) > 1) {
        proseMeasureOk = false;
      }
      if (cardRect.left < proseRect.right + 16) {
        overlaps.push(`${id}: card left (${Math.round(cardRect.left)}) overlaps prose right (${Math.round(proseRect.right)})`);
      }
      if (cardRect.right > document.documentElement.clientWidth + 1) {
        overlaps.push(`${id}: card right (${Math.round(cardRect.right)}) exceeds viewport (${document.documentElement.clientWidth})`);
      }
      if (prevCardRect && prevCardRect.bottom > cardRect.top + 1) {
        overlaps.push(`${id}: card top (${Math.round(cardRect.top)}) overlaps previous card bottom (${Math.round(prevCardRect.bottom)})`);
      }
      const maxRatio = spec.tierPolicy[tier]?.maxOverhangRatio ?? 1.15;
      if (cardPx > Math.max(prosePx * maxRatio, prosePx + 60)) {
        heightViolations.push(`${id} (${tier}): cardPx ${cardPx} overhangs prosePx ${prosePx}`);
      }
      prevCardRect = cardRect;
    } else {
      if (proseRect.width > spec.proseWidthPx + 1 || proseRect.width < 200) {
        proseMeasureOk = false;
      }
      if (cardRect.top < proseRect.bottom - 1) {
        overlaps.push(`${id}: inline card top (${Math.round(cardRect.top)}) above prose bottom (${Math.round(proseRect.bottom)})`);
      }
      if (cardRect.right > proseRect.right + 2) {
        overlaps.push(`${id}: inline card right (${Math.round(cardRect.right)}) exceeds prose right (${Math.round(proseRect.right)})`);
      }
    }
  }

  const median = (arr) => {
    if (arr.length === 0) return 0;
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 1 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
  };

  const tierMedianCardPx = {
    S: median(byTier.S),
    M: median(byTier.M),
    L: median(byTier.L),
  };

  if (tierMedianCardPx.S > 0 && tierMedianCardPx.M > 0 && tierMedianCardPx.S >= tierMedianCardPx.M) {
    heightViolations.push(`tier inversion: median(S)=${tierMedianCardPx.S} >= median(M)=${tierMedianCardPx.M}`);
  }
  if (tierMedianCardPx.M > 0 && tierMedianCardPx.L > 0 && tierMedianCardPx.M >= tierMedianCardPx.L) {
    heightViolations.push(`tier inversion: median(M)=${tierMedianCardPx.M} >= median(L)=${tierMedianCardPx.L}`);
  }

  return {
    viewportWidth,
    layoutMode,
    overflow,
    rootBgColor,
    hasThemeButton,
    proseMeasureOk,
    visibleSpyTargets,
    tierMedianCardPx,
    bands,
    overlaps,
    heightViolations,
  };
}
