#!/usr/bin/env node
import { createServer } from "node:http";
import { access, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { spawn, spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { MARGIN_LAYOUT_SPEC, evaluateMarginGeometryInBrowser } from "./margin-bands.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_SITE_ROOT = path.join(REPO_ROOT, "site");

const CONTENT_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

export async function startStaticServer(siteRoot = DEFAULT_SITE_ROOT, port = 0) {
  const resolvedRoot = path.resolve(siteRoot);
  const server = createServer(async (request, response) => {
    try {
      const reqUrl = new URL(request.url, "http://127.0.0.1");
      const pathname = decodeURIComponent(reqUrl.pathname);
      const relative = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
      const filePath = path.resolve(resolvedRoot, `.${relative}`);

      if (!filePath.startsWith(`${resolvedRoot}${path.sep}`)) {
        response.writeHead(403).end("Forbidden");
        return;
      }

      const body = await readFile(filePath);
      const ext = path.extname(filePath).toLowerCase();
      response.writeHead(200, {
        "content-type": CONTENT_TYPES[ext] || "application/octet-stream",
        "cache-control": "no-store",
      });
      response.end(body);
    } catch {
      const reqUrl = new URL(request.url, "http://127.0.0.1");
      if (reqUrl.pathname === "/favicon.ico") {
        response.writeHead(204).end();
        return;
      }
      response.writeHead(404).end("Not found");
    }
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", resolve);
  });

  const boundPort = server.address().port;
  return {
    server,
    port: boundPort,
    url: `http://127.0.0.1:${boundPort}`,
    close: () =>
      new Promise((resolve) => {
        server.closeAllConnections?.();
        server.close(() => resolve());
      }),
  };
}

async function resolveWindowsChrome() {
  const candidates = [
    process.env.CHROME_EXE,
    "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe",
    "/mnt/c/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  ].filter(Boolean);

  for (const candidate of candidates) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // try next
    }
  }
  return null;
}

export async function launchBrowser() {
  try {
    const browser = await chromium.launch({ headless: true });
    return {
      browser,
      engine: "linux-playwright-chromium",
      cleanup: async () => {
        await browser.close().catch(() => {});
      },
    };
  } catch (launchErr) {
    const winChrome = await resolveWindowsChrome();
    if (!winChrome) {
      throw new Error(
        `Playwright Chromium launch failed (${launchErr.message}) and no Windows Chrome executable was found for CDP fallback.`
      );
    }

    const winProfile = `C:\\Windows\\Temp\\skills123-verify-${process.pid}-${Date.now()}`;
    const child = spawn(
      winChrome,
      [
        "--headless=new",
        "--remote-debugging-port=0",
        `--user-data-dir=${winProfile}`,
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-gpu",
      ],
      { stdio: ["ignore", "ignore", "pipe"] }
    );

    const wsEndpoint = await new Promise((resolve, reject) => {
      let stderrBuf = "";
      const timer = setTimeout(() => {
        reject(new Error(`Timed out waiting for Windows Chrome DevTools endpoint. stderr: ${stderrBuf.slice(-400)}`));
      }, 15000);

      child.once("exit", (code) => {
        clearTimeout(timer);
        reject(new Error(`Windows Chrome exited early (code ${code}). stderr: ${stderrBuf.slice(-400)}`));
      });

      child.stderr.on("data", (chunk) => {
        stderrBuf += chunk.toString("utf8");
        const match = /DevTools listening on (ws:\/\/\S+)/.exec(stderrBuf);
        if (match) {
          clearTimeout(timer);
          resolve(match[1]);
        }
      });
    }).catch((cdpErr) => {
      child.kill("SIGKILL");
      throw new Error(`Linux Playwright failed (${launchErr.message}) and Windows Chrome CDP fallback failed (${cdpErr.message}).`);
    });

    const connected = await chromium.connectOverCDP(wsEndpoint);

    return {
      browser: connected,
      engine: "windows-chrome-cdp-playwright",
      cleanup: async () => {
        await connected.close().catch(() => {});
        if (!child.killed) {
          child.kill("SIGTERM");
          await new Promise((r) => setTimeout(r, 150));
          if (!child.killed) child.kill("SIGKILL");
        }
      },
    };
  }
}

async function auditViewport(page, label, transferBytes) {
  const metrics = await page.evaluate(() => {
    const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
    const header = document.querySelector(".site-header, .workspace-header");
    const navItems = [...document.querySelectorAll(".site-header .nav > *, .site-nav > *")].filter(
      (el) => getComputedStyle(el).display !== "none"
    );
    const navTops = new Set(navItems.map((el) => Math.round(el.getBoundingClientRect().top)));

    const bodyFontSizes = new Set();
    const fontFamilies = new Set();
    let minAboveFoldFont = Infinity;
    let smallestElDesc = "";

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.textContent.trim()) continue;
      const el = node.parentElement;
      if (!el || el.closest("[hidden]")) continue;
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || el.classList.contains("sr-only")) {
        continue;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      const fs = Math.round(parseFloat(style.fontSize) * 10) / 10;
      const primaryFamily = style.fontFamily.split(",")[0].replace(/['"]/g, "").trim();
      if (primaryFamily) fontFamilies.add(primaryFamily);

      if (rect.top < window.innerHeight && rect.bottom > 0 && fs < minAboveFoldFont) {
        minAboveFoldFont = fs;
        const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/).slice(0, 2).join(".") : "";
        smallestElDesc = `${el.tagName.toLowerCase()}${cls ? `.${cls}` : ""} (${fs}px)`;
      }

      if (!el.matches("h1, h1 *, .brand, .brand *, .mark, .workspace-detail h2")) {
        bodyFontSizes.add(fs);
      }
    }

    const sortedSizes = [...bodyFontSizes].sort((a, b) => a - b);
    const families = [...fontFamilies];
    return {
      overflow,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      headerHeight: header ? Math.round(header.getBoundingClientRect().height) : 0,
      singleLineNav: navTops.size <= 1,
      minAboveFoldFont: Number.isFinite(minAboveFoldFont) ? minAboveFoldFont : 0,
      smallestElDesc,
      bodyFontSizes: sortedSizes,
      bodyFontSizeCount: sortedSizes.length,
      fontFamilies: families,
      fontFamilyCount: families.length,
    };
  });

  return { label, transferBytes, ...metrics };
}

function parseViewport(spec) {
  const match = /^(\d+)x(\d+)$/i.exec(spec || "");
  if (!match) throw new Error(`Invalid viewport "${spec}". Expected WxH such as 1440x900.`);
  return { width: Number(match[1]), height: Number(match[2]) };
}

function parseArgs(argv) {
  const args = {
    route: "/",
    scenario: null,
    out: "/tmp/verify-site",
    name: null,
    viewport: null,
    scroll: 0,
    siteRoot: DEFAULT_SITE_ROOT,
    serveOnly: false,
    doctorUrl: null,
    runE2e: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--route") args.route = argv[++i];
    else if (token === "--scenario") args.scenario = argv[++i];
    else if (token === "--out") args.out = argv[++i];
    else if (token === "--name") args.name = argv[++i];
    else if (token === "--viewport") args.viewport = argv[++i];
    else if (token === "--scroll") args.scroll = Number(argv[++i] || 0);
    else if (token === "--site-root") args.siteRoot = path.resolve(argv[++i]);
    else if (token === "--serve-only") args.serveOnly = true;
    else if (token === "--doctor") args.doctorUrl = argv[++i];
    else if (token === "--run-e2e") args.runE2e = true;
    else if (token === "--help" || token === "-h") args.help = true;
    else throw new Error(`Unknown argument: ${token}`);
  }
  return args;
}

async function runE2eWithFallback() {
  const shimPath = path.join(os.tmpdir(), `skills123-pw-shim-${process.pid}-${Date.now()}.cjs`);
  const winChrome = await resolveWindowsChrome();
  const playwrightPath = require.resolve("playwright");
  const shimSource = `const { spawn } = require("node:child_process");
const pw = require(${JSON.stringify(playwrightPath)});
const winChrome = ${JSON.stringify(winChrome)};

async function launchWithFallback(options) {
  try {
    return await pw.chromium.launch(options);
  } catch (err) {
    if (!winChrome) throw err;
    const winProfile = \`C:\\\\Windows\\\\Temp\\\\skills123-e2e-\${process.pid}-\${Date.now()}\`;
    const child = spawn(
      winChrome,
      [
        "--headless=new",
        "--remote-debugging-port=0",
        \`--user-data-dir=\${winProfile}\`,
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-gpu",
      ],
      { stdio: ["ignore", "ignore", "pipe"] }
    );
    const wsEndpoint = await new Promise((resolve, reject) => {
      let buf = "";
      const timer = setTimeout(() => reject(new Error("Timed out waiting for Windows Chrome CDP")), 15000);
      child.once("exit", (code) => {
        clearTimeout(timer);
        reject(new Error(\`Windows Chrome exited early (code \${code})\`));
      });
      child.stderr.on("data", (chunk) => {
        buf += chunk.toString("utf8");
        const m = /DevTools listening on (ws:\\/\\/\\S+)/.exec(buf);
        if (m) {
          clearTimeout(timer);
          resolve(m[1]);
        }
      });
    });
    const browser = await pw.chromium.connectOverCDP(wsEndpoint);
    const origClose = browser.close.bind(browser);
    browser.close = async () => {
      await origClose().catch(() => {});
      if (!child.killed) {
        child.kill("SIGTERM");
        await new Promise((r) => setTimeout(r, 150));
        if (!child.killed) child.kill("SIGKILL");
      }
    };
    return browser;
  }
}

module.exports = {
  ...pw,
  chromium: { ...pw.chromium, launch: launchWithFallback },
};
`;

  await writeFile(shimPath, shimSource, "utf8");
  try {
    const res = spawnSync("npm", ["run", "test:e2e"], {
      cwd: REPO_ROOT,
      stdio: "inherit",
      env: { ...process.env, PLAYWRIGHT_MODULE: shimPath },
    });
    process.exit(res.status ?? 1);
  } finally {
    await rm(shimPath, { force: true }).catch(() => {});
  }
}

async function runDoctorAgainstUrl(targetUrl) {
  const base = targetUrl.replace(/\/$/, "");
  const endpoints = ["/", "/assets/data/catalog.json", "/assets/data/workbench.json"];
  const checks = [];
  let healthy = true;

  for (const ep of endpoints) {
    const started = Date.now();
    try {
      const res = await fetch(`${base}${ep}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const ok = res.status === 200 && buf.length > 0;
      if (!ok) healthy = false;
      checks.push({ endpoint: ep, status: res.status, bytes: buf.length, ms: Date.now() - started, ok });
    } catch (err) {
      healthy = false;
      checks.push({ endpoint: ep, status: 0, error: err.message, ms: Date.now() - started, ok: false });
    }
  }
  return { healthy, baseUrl: base, checks };
}

async function capturePage({
  browser,
  baseUrl,
  route,
  viewport,
  outDir,
  fileName,
  scrollY,
  waitUntil = "networkidle",
  interact,
  errors,
}) {
  const isMobile = viewport.width <= 480;
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: isMobile ? 2 : 1,
    isMobile,
    hasTouch: isMobile,
  });
  const page = await context.newPage();
  let transferBytes = 0;

  page.on("pageerror", (err) => errors.push(`${route} (${viewport.width}x${viewport.height}) pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      errors.push(`${route} (${viewport.width}x${viewport.height}) console.error: ${msg.text()}`);
    }
  });
  page.on("response", async (response) => {
    if (!response.url().startsWith(baseUrl)) return;
    if (response.status() >= 400) {
      errors.push(`${route} (${viewport.width}x${viewport.height}) HTTP ${response.status()}: ${response.url()}`);
      return;
    }
    try {
      const body = await response.body();
      transferBytes += body.length;
    } catch {
      // ignore body-unavailable responses (e.g. 204)
    }
  });

  await page.goto(`${baseUrl}${route}`, { waitUntil });
  await page.evaluate(() => document.fonts?.ready).catch(() => {});

  const assertions = [];
  if (interact) {
    const res = await interact(page);
    if (Array.isArray(res)) assertions.push(...res);
  }

  if (scrollY > 0) {
    await page.evaluate((y) => window.scrollTo(0, y), scrollY);
    await page.waitForTimeout(150);
  }

  const label = `${route} ${viewport.width}x${viewport.height}`;
  const audit = await auditViewport(page, label, transferBytes);
  const screenshotPath = path.join(outDir, fileName);
  await page.screenshot({ path: screenshotPath });
  await context.close();

  return { audit, assertions, screenshotPath, transferBytes };
}

const SCENARIOS = {
  "home-desktop": {
    route: "/",
    viewports: [{ width: 1440, height: 900, suffix: "desktop" }],
  },
  "home-mobile": {
    route: "/",
    viewports: [{ width: 390, height: 844, suffix: "mobile" }],
  },
  "pstack-filter": {
    route: "/packages/pstack/",
    viewports: [{ width: 1440, height: 900, suffix: "desktop" }],
    interact: async (page) => {
      await page.getByRole("button", { name: "质量与验证", exact: true }).click();
      const count = await page.locator(".skill-row").count();
      return [{ name: "pstack filtered .skill-row count", expected: 8, actual: count, passed: count === 8 }];
    },
  },
  "pstack-graph": {
    route: "/packages/pstack/?view=graph",
    viewports: [{ width: 1440, height: 900, suffix: "desktop" }],
    interact: async (page) => {
      const svgVisible = await page.locator("svg.skill-graph-svg").isVisible();
      const chipCount = await page.locator(".skill-graph-chip").count();
      return [
        { name: "svg.skill-graph-svg visible", expected: true, actual: svgVisible, passed: svgVisible === true },
        { name: ".skill-graph-chip count", expected: 51, actual: chipCount, passed: chipCount === 51 },
      ];
    },
  },
  "dev-drawer": {
    route: "/packages/development/",
    viewports: [{ width: 390, height: 844, suffix: "mobile" }],
    interact: async (page) => {
      await page.locator('[data-skill-id="implement"]').click();
      await page.waitForTimeout(220);
      const isOpen = await page.locator(".workspace-detail").evaluate((n) => n.classList.contains("is-open"));
      const visible = await page.locator(".workspace-detail.is-open").isVisible();
      return [
        { name: ".workspace-detail.is-open visible", expected: true, actual: isOpen && visible, passed: isOpen && visible },
      ];
    },
  },
  workbench: {
    route: "/workbench/",
    viewports: [{ width: 1440, height: 900, suffix: "desktop" }],
    interact: async (page) => {
      await page.waitForSelector(".workbench-layer");
      await page.locator("#workbench-site-toggle").click();
      const siteOnly = await page.locator(".workbench-stack.is-site-only").count();
      const layers = await page.locator(".workbench-layer").count();
      return [
        { name: ".workbench-stack.is-site-only active", expected: 1, actual: siteOnly, passed: siteOnly === 1 },
        { name: ".workbench-layer count", expected: 5, actual: layers, passed: layers === 5 },
      ];
    },
  },
  "asset-research": {
    route: "/workbench/asset-research/",
    viewports: [{ width: 1440, height: 900, suffix: "desktop" }],
    interact: async (page) => {
      await page.waitForSelector("#workbench-list .package-index-row");
      const rows = await page.locator("#workbench-list .package-index-row").count();
      return [
        { name: "#workbench-list .package-index-row count", expected: 5, actual: rows, passed: rows === 5 },
      ];
    },
  },
  doctor: {
    route: "/",
    viewports: [{ width: 1440, height: 900, suffix: "doctor" }],
  },
  "handbook-search": {
    route: "/guides/shopify-handbook/",
    viewports: [{ width: 1440, height: 900, suffix: "desktop" }],
    interact: async (page) => {
      await page.locator("#site-search").click();
      const input = page.locator(".xxd-palette__search input, .xxd-palette input").first();
      await input.waitFor({ state: "visible" });
      await input.fill("注册");
      await page.waitForFunction(() => {
        const list = document.querySelector(".xxd-palette__list");
        return Boolean(list && list.innerText.includes("注册"));
      });
      const hits = await page.locator(".xxd-palette__list").innerText();
      const opened = hits.includes("注册");
      return [
        {
          name: "handbook search 注册 shows a hit",
          expected: true,
          actual: opened,
          passed: opened,
        },
      ];
    },
  },
  "handbook-search-aihero": {
    route: "/guides/aihero-handbook/",
    viewports: [{ width: 1440, height: 900, suffix: "desktop" }],
    interact: async (page) => {
      await page.locator("#site-search").click();
      const input = page.locator(".xxd-palette__search input, .xxd-palette input").first();
      await input.waitFor({ state: "visible" });
      await input.fill("Agent");
      await page.waitForFunction(() => {
        const list = document.querySelector(".xxd-palette__list");
        return Boolean(list && /Agent|智能体/.test(list.innerText));
      });
      const hits = await page.locator(".xxd-palette__list").innerText();
      const opened = /Agent|智能体/.test(hits);
      return [
        {
          name: "handbook search Agent shows a live docs hit",
          expected: true,
          actual: opened,
          passed: opened,
        },
      ];
    },
  },
  "handbook-search-aihero-hit": {
    route: "/guides/aihero-handbook/",
    viewports: [{ width: 1440, height: 900, suffix: "desktop" }],
    interact: async (page) => {
      await page.locator("#site-search").click();
      const input = page.locator(".xxd-palette__search input, .xxd-palette input").first();
      await input.waitFor({ state: "visible" });
      await input.fill("Agent");
      await page.waitForFunction(() => {
        const list = document.querySelector(".xxd-palette__list");
        return Boolean(list && /Agent|智能体/.test(list.innerText));
      });
      const hit = page
        .locator(".xxd-palette__list [role='option'], .xxd-palette__list button, .xxd-palette__list a, .xxd-palette__list li")
        .filter({ hasText: /Agent|智能体/ })
        .first();
      await hit.click();
      await page.waitForURL(/\/guides\/aihero-handbook\/docs\//);
      const url = page.url();
      const h1 = page.locator("main h1");
      const visible = await h1.isVisible();
      const text = (await h1.innerText()).trim();
      const stub = await page.locator("[data-handbook-redirect], [data-handbook-removed]").count();
      return [
        {
          name: "handbook search Agent opens a live docs page",
          expected: "/guides/aihero-handbook/docs/",
          actual: url,
          passed: url.includes("/guides/aihero-handbook/docs/") && visible && text.length > 0 && stub === 0,
        },
      ];
    },
  },
  "handbook-search-theme": {
    route: "/guides/shopify-handbook/",
    viewports: [{ width: 1440, height: 900, suffix: "desktop" }],
    interact: async (page) => {
      await page.locator("#site-search").click();
      const input = page.locator(".xxd-palette__search input, .xxd-palette input").first();
      await input.waitFor({ state: "visible" });
      await input.fill("选主题");
      await page.waitForFunction(() => {
        const list = document.querySelector(".xxd-palette__list");
        return Boolean(list && /选主题|怎么选/.test(list.innerText));
      });
      const hit = page
        .locator(".xxd-palette__list [role='option'], .xxd-palette__list button, .xxd-palette__list a, .xxd-palette__list li")
        .filter({ hasText: /选主题|怎么选/ })
        .first();
      await hit.click();
      await page.waitForURL(/\/guides\/shopify-handbook\/docs\/themes\/choose-a-theme\//);
      const h1 = page.locator("main#main h1");
      const visible = await h1.isVisible();
      const text = (await h1.innerText()).trim();
      return [
        {
          name: "merged theme page h1 visible",
          expected: true,
          actual: visible,
          passed: visible && text.length > 0,
        },
      ];
    },
  },
  "founders-playbook": {
    route: "/guides/founders-playbook/",
    viewports: [
      { width: 1600, height: 900, suffix: "1600" },
      { width: 1440, height: 900, suffix: "1440" },
      { width: 1280, height: 800, suffix: "1280" },
      { width: 390, height: 844, suffix: "390" },
    ],
    interact: async (page) => {
      const geo = await page.evaluate(evaluateMarginGeometryInBrowser, MARGIN_LAYOUT_SPEC);
      return [
        { name: "margin overflow false", expected: false, actual: geo.overflow, passed: geo.overflow === false },
        { name: "margin proseMeasureOk", expected: true, actual: geo.proseMeasureOk, passed: geo.proseMeasureOk === true },
        { name: "margin visibleSpyTargets", expected: 79, actual: geo.visibleSpyTargets, passed: geo.visibleSpyTargets === 79 },
        { name: "margin overlaps empty", expected: 0, actual: geo.overlaps.length, passed: geo.overlaps.length === 0 },
        { name: "margin heightViolations empty", expected: 0, actual: geo.heightViolations.length, passed: geo.heightViolations.length === 0 },
        { name: "margin light theme locked", expected: MARGIN_LAYOUT_SPEC.lightBgRgb, actual: geo.rootBgColor, passed: geo.rootBgColor === MARGIN_LAYOUT_SPEC.lightBgRgb && geo.hasThemeButton === false },
      ];
    },
  },
  "ideas-into-ai-agents": {
    route: "/guides/ideas-into-ai-agents/",
    viewports: [
      { width: 1600, height: 900, suffix: "1600" },
      { width: 1440, height: 900, suffix: "1440" },
      { width: 1280, height: 800, suffix: "1280" },
      { width: 390, height: 844, suffix: "390" },
    ],
    interact: async (page) => {
      const geo = await page.evaluate(evaluateMarginGeometryInBrowser, MARGIN_LAYOUT_SPEC);
      const imagesOk = await page.evaluate(() => {
        const imgs = [...document.querySelectorAll(".prose img")];
        return imgs.length === 6 && imgs.every((img) => img.complete && img.naturalWidth > 0);
      });
      return [
        { name: "margin overflow false", expected: false, actual: geo.overflow, passed: geo.overflow === false },
        { name: "margin proseMeasureOk", expected: true, actual: geo.proseMeasureOk, passed: geo.proseMeasureOk === true },
        { name: "margin visibleSpyTargets", expected: 25, actual: geo.visibleSpyTargets, passed: geo.visibleSpyTargets === 25 },
        { name: "margin overlaps empty", expected: 0, actual: geo.overlaps.length, passed: geo.overlaps.length === 0 },
        { name: "margin heightViolations empty", expected: 0, actual: geo.heightViolations.length, passed: geo.heightViolations.length === 0 },
        { name: "margin light theme locked", expected: MARGIN_LAYOUT_SPEC.lightBgRgb, actual: geo.rootBgColor, passed: geo.rootBgColor === MARGIN_LAYOUT_SPEC.lightBgRgb && geo.hasThemeButton === false },
        { name: "prose images loaded", expected: true, actual: imagesOk, passed: imagesOk === true },
      ];
    },
  },
  "ai-native-sdlc-playbook": {
    route: "/guides/ai-native-sdlc-playbook/",
    waitUntil: "domcontentloaded",
    viewports: [
      { width: 1600, height: 900, suffix: "1600" },
      { width: 1440, height: 900, suffix: "1440" },
      { width: 1280, height: 800, suffix: "1280" },
      { width: 390, height: 844, suffix: "390" },
    ],
    interact: async (page) => {
      const geo = await page.evaluate(evaluateMarginGeometryInBrowser, MARGIN_LAYOUT_SPEC);
      const hasVideo = await page.evaluate(() => document.querySelector("video.playbook-embed__video") !== null);
      return [
        { name: "margin overflow false", expected: false, actual: geo.overflow, passed: geo.overflow === false },
        { name: "margin proseMeasureOk", expected: true, actual: geo.proseMeasureOk, passed: geo.proseMeasureOk === true },
        { name: "margin visibleSpyTargets", expected: 32, actual: geo.visibleSpyTargets, passed: geo.visibleSpyTargets === 32 },
        { name: "margin overlaps empty", expected: 0, actual: geo.overlaps.length, passed: geo.overlaps.length === 0 },
        { name: "margin heightViolations empty", expected: 0, actual: geo.heightViolations.length, passed: geo.heightViolations.length === 0 },
        { name: "margin light theme locked", expected: MARGIN_LAYOUT_SPEC.lightBgRgb, actual: geo.rootBgColor, passed: geo.rootBgColor === MARGIN_LAYOUT_SPEC.lightBgRgb && geo.hasThemeButton === false },
        { name: "opening video present", expected: true, actual: hasVideo, passed: hasVideo === true },
      ];
    },
  },
  "rethinking-claude-code-best-practices": {
    route: "/guides/rethinking-claude-code-best-practices/",
    viewports: [
      { width: 1600, height: 900, suffix: "1600" },
      { width: 1440, height: 900, suffix: "1440" },
      { width: 1280, height: 800, suffix: "1280" },
      { width: 390, height: 844, suffix: "390" },
    ],
    interact: async (page) => {
      const geo = await page.evaluate(evaluateMarginGeometryInBrowser, MARGIN_LAYOUT_SPEC);
      const animSvgs = await page.evaluate(() => document.querySelectorAll(".anim-figure svg.anim-svg").length);
      return [
        { name: "margin overflow false", expected: false, actual: geo.overflow, passed: geo.overflow === false },
        { name: "margin proseMeasureOk", expected: true, actual: geo.proseMeasureOk, passed: geo.proseMeasureOk === true },
        { name: "margin visibleSpyTargets", expected: 26, actual: geo.visibleSpyTargets, passed: geo.visibleSpyTargets === 26 },
        { name: "margin overlaps empty", expected: 0, actual: geo.overlaps.length, passed: geo.overlaps.length === 0 },
        { name: "margin heightViolations empty", expected: 0, actual: geo.heightViolations.length, passed: geo.heightViolations.length === 0 },
        { name: "margin light theme locked", expected: MARGIN_LAYOUT_SPEC.lightBgRgb, actual: geo.rootBgColor, passed: geo.rootBgColor === MARGIN_LAYOUT_SPEC.lightBgRgb && geo.hasThemeButton === false },
        { name: "12 interactive SVG animations rendered", expected: 12, actual: animSvgs, passed: animSvgs === 12 },
      ];
    },
  },
  "robotics-6-months": {
    route: "/guides/robotics-6-months/",
    viewports: [
      { width: 1600, height: 900, suffix: "1600" },
      { width: 1440, height: 900, suffix: "1440" },
      { width: 1280, height: 800, suffix: "1280" },
      { width: 390, height: 844, suffix: "390" },
    ],
    interact: async (page) => {
      const geo = await page.evaluate(evaluateMarginGeometryInBrowser, MARGIN_LAYOUT_SPEC);
      const copyBtns = await page.evaluate(() => document.querySelectorAll("[data-copy]").length);
      return [
        { name: "margin overflow false", expected: false, actual: geo.overflow, passed: geo.overflow === false },
        { name: "margin proseMeasureOk", expected: true, actual: geo.proseMeasureOk, passed: geo.proseMeasureOk === true },
        { name: "margin visibleSpyTargets", expected: 77, actual: geo.visibleSpyTargets, passed: geo.visibleSpyTargets === 77 },
        { name: "margin bands count", expected: 49, actual: geo.bands.length, passed: geo.bands.length === 49 },
        { name: "margin overlaps empty", expected: 0, actual: geo.overlaps.length, passed: geo.overlaps.length === 0 },
        { name: "margin heightViolations empty", expected: 0, actual: geo.heightViolations.length, passed: geo.heightViolations.length === 0 },
        { name: "margin light theme locked", expected: MARGIN_LAYOUT_SPEC.lightBgRgb, actual: geo.rootBgColor, passed: geo.rootBgColor === MARGIN_LAYOUT_SPEC.lightBgRgb && geo.hasThemeButton === false },
        { name: "11 copyable code/prompt blocks", expected: 11, actual: copyBtns, passed: copyBtns === 11 },
      ];
    },
  },
};

function printHelp() {
  console.log(`Usage: node scripts/verify-site.mjs [options]

Options:
  --route <path>       Route to verify (default: "/")
  --scenario <name>    Named scenario: ${Object.keys(SCENARIOS).join(", ")}
  --out <dir>          Directory for screenshots and report.json (default: "/tmp/verify-site")
  --name <slug>        Base filename for screenshot(s) (without .png)
  --viewport <WxH>     Single viewport override (e.g. 1440x900 or 390x844)
  --scroll <px>        Scroll vertically before screenshot
  --site-root <dir>    Static directory to serve (default: "./site")
  --serve-only         Start static server and print READY <url> until SIGINT/SIGTERM
  --doctor <url>       Run read-only health check against a running server URL
  --run-e2e            Run npm run test:e2e with automatic WSL2 Windows Chrome CDP fallback
  -h, --help           Show this help message`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  if (args.runE2e) {
    await runE2eWithFallback();
    return;
  }

  if (args.doctorUrl) {
    const result = await runDoctorAgainstUrl(args.doctorUrl);
    console.log(JSON.stringify(result, null, 2));
    if (!result.healthy) process.exit(1);
    return;
  }

  if (args.serveOnly) {
    const srv = await startStaticServer(args.siteRoot, 0);
    console.log(`READY ${srv.url}`);
    const shutdown = async () => {
      await srv.close();
      process.exit(0);
    };
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
    return;
  }

  const startedAt = Date.now();
  await mkdir(args.out, { recursive: true });

  const srv = await startStaticServer(args.siteRoot, 0);
  const { browser, engine, cleanup } = await launchBrowser();

  const errors = [];
  const audits = [];
  const assertions = [];
  const screenshots = [];
  let doctor = null;

  try {
    const scenario = args.scenario ? SCENARIOS[args.scenario] : null;
    if (args.scenario && !scenario) {
      throw new Error(`Unknown scenario "${args.scenario}". Available: ${Object.keys(SCENARIOS).join(", ")}`);
    }

    if (args.scenario === "doctor") {
      doctor = await runDoctorAgainstUrl(srv.url);
      assertions.push({
        name: "doctor health check",
        expected: true,
        actual: doctor.healthy,
        passed: doctor.healthy,
      });
    }

    const route = scenario ? scenario.route : args.route;
    const viewports = args.viewport
      ? [{ ...parseViewport(args.viewport), suffix: args.viewport }]
      : scenario
        ? scenario.viewports
        : [
            { width: 1440, height: 900, suffix: "desktop" },
            { width: 390, height: 844, suffix: "mobile" },
          ];

    const routeSlug =
      args.name ||
      args.scenario ||
      (route === "/" ? "home" : route.replace(/^\/|\/$/g, "").replace(/[^a-z0-9]+/gi, "-"));

    for (const vp of viewports) {
      const fileName =
        args.name && viewports.length === 1 ? `${args.name}.png` : `${routeSlug}-${vp.suffix}.png`;
      const result = await capturePage({
        browser,
        baseUrl: srv.url,
        route,
        viewport: { width: vp.width, height: vp.height },
        outDir: args.out,
        fileName,
        scrollY: args.scroll,
        waitUntil: scenario?.waitUntil,
        interact: scenario?.interact,
        errors,
      });
      audits.push(result.audit);
      assertions.push(...result.assertions);
      screenshots.push(result.screenshotPath);
    }
  } finally {
    await cleanup();
    await srv.close();
  }

  const overflow = audits.some((a) => a.overflow);
  const failedAssertions = assertions.filter((a) => !a.passed);
  const report = {
    engine,
    route: args.scenario ? SCENARIOS[args.scenario].route : args.route,
    scenario: args.scenario,
    durationMs: Date.now() - startedAt,
    overflow,
    transferBytes: audits[0]?.transferBytes ?? 0,
    errors,
    assertions,
    ...(doctor ? { doctor } : {}),
    screenshots,
    audits,
  };

  await writeFile(path.join(args.out, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report, null, 2));

  if (errors.length > 0 || failedAssertions.length > 0) {
    process.exit(1);
  }
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  main().catch((err) => {
    console.error(err.stack || err.message);
    process.exit(1);
  });
}
