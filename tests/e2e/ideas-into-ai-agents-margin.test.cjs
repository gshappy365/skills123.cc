const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");
const { createServer } = require("node:http");
const path = require("node:path");
const { after, before, test } = require("node:test");

const playwrightModule = process.env.PLAYWRIGHT_MODULE || "playwright";
const { chromium } = require(playwrightModule);

const siteRoot = path.resolve(__dirname, "../../site");
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

let browser;
let server;
let baseUrl;
let MARGIN_LAYOUT_SPEC;
let evaluateMarginGeometryInBrowser;

before(async () => {
  const mod = await import("../../scripts/margin-bands.mjs");
  MARGIN_LAYOUT_SPEC = mod.MARGIN_LAYOUT_SPEC;
  evaluateMarginGeometryInBrowser = mod.evaluateMarginGeometryInBrowser;

  server = createServer(async (req, res) => {
    const requestUrl = new URL(req.url || "/", "http://127.0.0.1");
    if (requestUrl.pathname === "/favicon.ico") {
      res.writeHead(204);
      res.end();
      return;
    }
    const cleanPath = decodeURIComponent(requestUrl.pathname);
    const relativePath = cleanPath.endsWith("/")
      ? `${cleanPath.slice(1)}index.html`
      : cleanPath.slice(1);
    const filePath = path.resolve(siteRoot, relativePath);
    if (!filePath.startsWith(siteRoot)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }
    try {
      const body = await readFile(filePath);
      const ext = path.extname(filePath);
      res.writeHead(200, { "content-type": contentTypes[ext] || "application/octet-stream" });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});

after(async () => {
  if (browser) await browser.close();
  if (server) await new Promise((resolve) => server.close(resolve));
});

const VIEWPORTS = [
  { width: 1600, height: 900, expectedMode: "rail" },
  { width: 1440, height: 900, expectedMode: "rail" },
  { width: 1320, height: 900, expectedMode: "rail" },
  { width: 1280, height: 800, expectedMode: "inline" },
  { width: 390, height: 844, expectedMode: "inline", isMobile: true, hasTouch: true },
];

for (const vp of VIEWPORTS) {
  test(`ideas-into-ai-agents margin bands geometry & light Kami lock at ${vp.width}x${vp.height}`, async () => {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      colorScheme: "dark",
      isMobile: Boolean(vp.isMobile),
      hasTouch: Boolean(vp.hasTouch),
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto(`${baseUrl}/guides/ideas-into-ai-agents/`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts?.ready).catch(() => {});

    const geo = await page.evaluate(evaluateMarginGeometryInBrowser, MARGIN_LAYOUT_SPEC);
    const imagesLoaded = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll(".prose img")];
      return imgs.length === 6 && imgs.every((img) => img.complete && img.naturalWidth > 0);
    });

    assert.equal(geo.layoutMode, vp.expectedMode);
    assert.equal(geo.overflow, false);
    assert.equal(geo.proseMeasureOk, true);
    assert.equal(geo.visibleSpyTargets, 25);
    assert.equal(geo.bands.length, 19);
    assert.equal(imagesLoaded, true);
    assert.deepEqual(geo.overlaps, []);
    assert.deepEqual(geo.heightViolations, []);
    assert.equal(geo.rootBgColor, MARGIN_LAYOUT_SPEC.lightBgRgb);
    assert.equal(geo.hasThemeButton, false);
    assert.deepEqual(errors, []);

    await context.close();
  });
}

test("ideas-into-ai-agents preserves left TOC scroll-spy and Cmd/Ctrl+K search palette", async () => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: "dark",
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/guides/ideas-into-ai-agents/`, { waitUntil: "networkidle" });

  await page.locator('[data-spy-link][href="#07-搭建评估集"]').click();
  await page.waitForFunction(() => {
    const el = document.getElementById("07-搭建评估集");
    const active = [...document.querySelectorAll("[data-spy-link].is-active")].at(-1);
    if (!el || !active) return false;
    const top = el.getBoundingClientRect().top;
    return top >= 0 && top <= 140 && active.getAttribute("href") === "#07-搭建评估集";
  });
  const evalTop = await page.locator('[id="07-搭建评估集"]').evaluate((el) => el.getBoundingClientRect().top);
  assert.ok(evalTop >= 0 && evalTop <= 140, `Expected #07-搭建评估集 near top, got ${evalTop}`);

  await page.keyboard.press("Control+k");
  await page.locator("#palette[data-open]").waitFor({ state: "visible" });
  await page.locator("#palette-input").fill("影子模式");
  const hits = page.locator("#palette-list a");
  assert.ok((await hits.count()) >= 1);
  await hits.first().click();
  await page.locator("#palette[data-open]").waitFor({ state: "hidden" });
  await page.waitForFunction(() => {
    const el = document.getElementById("10-进入生产影子模式运行");
    if (!el) return false;
    const top = el.getBoundingClientRect().top;
    return top >= 0 && top <= 140;
  });
  assert.equal(await page.locator("#palette").getAttribute("data-open"), null);

  await page.locator("#search").click();
  await page.locator("#palette[data-open]").waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#palette").getAttribute("data-open"), null);

  await context.close();
});
