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
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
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
  test(`rethinking-claude-code-best-practices margin bands, 12 SVG animations & light Kami lock at ${vp.width}x${vp.height}`, async () => {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      colorScheme: "dark",
      isMobile: Boolean(vp.isMobile),
      hasTouch: Boolean(vp.hasTouch),
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto(`${baseUrl}/guides/rethinking-claude-code-best-practices/`, {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts?.ready).catch(() => {});

    const geo = await page.evaluate(evaluateMarginGeometryInBrowser, MARGIN_LAYOUT_SPEC);
    const animSvgs = await page.evaluate(() => document.querySelectorAll(".anim-figure svg.anim-svg").length);
    const minCardWidth = await page.evaluate(() =>
      Math.min(...[...document.querySelectorAll(".mg-card")].map((el) => Math.round(el.getBoundingClientRect().width)))
    );

    assert.equal(geo.layoutMode, vp.expectedMode);
    assert.equal(geo.overflow, false);
    assert.equal(geo.proseMeasureOk, true);
    assert.equal(geo.visibleSpyTargets, 26);
    assert.equal(geo.bands.length, 21);
    assert.equal(animSvgs, 12);
    assert.ok(minCardWidth >= 200, `Expected every card width >= 200px, got ${minCardWidth}px`);
    assert.deepEqual(geo.overlaps, []);
    assert.deepEqual(geo.heightViolations, []);
    assert.equal(geo.rootBgColor, MARGIN_LAYOUT_SPEC.lightBgRgb);
    assert.equal(geo.hasThemeButton, false);
    assert.deepEqual(errors, []);

    await context.close();
  });
}

test("rethinking-claude-code-best-practices preserves left TOC, Cmd/Ctrl+K search, and animation controls", async () => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: "dark",
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/guides/rethinking-claude-code-best-practices/`, {
    waitUntil: "networkidle",
  });

  await page.locator('[data-spy-link][href="#run-checks-in-a-hook"]').click();
  await page.waitForFunction(() => {
    const el = document.getElementById("run-checks-in-a-hook");
    if (!el) return false;
    const top = el.getBoundingClientRect().top;
    return top >= 0 && top <= 160;
  });

  await page.locator("#search").click();
  const cmdInput = page.locator("#palette-input");
  await cmdInput.waitFor({ state: "visible" });
  await cmdInput.fill("沙箱");
  const hit = page.locator("#palette-list a").filter({ hasText: "沙箱" }).first();
  await hit.waitFor({ state: "visible" });
  await hit.click();
  await page.waitForFunction(() => decodeURIComponent(location.hash) === "#run-commands-in-a-sandbox");

  const toggleBtn = page.locator('#anim-1 [data-anim-toggle]');
  const beforeLabel = (await toggleBtn.innerText()).trim();
  await toggleBtn.click();
  const afterLabel = (await toggleBtn.innerText()).trim();
  assert.notEqual(afterLabel, beforeLabel);

  await context.close();
});
