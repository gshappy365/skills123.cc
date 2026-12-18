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
  ".mp4": "video/mp4",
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
  test(`ai-native-sdlc-playbook margin bands geometry & light Kami lock at ${vp.width}x${vp.height}`, async () => {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      colorScheme: "dark",
      isMobile: Boolean(vp.isMobile),
      hasTouch: Boolean(vp.hasTouch),
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto(`${baseUrl}/guides/ai-native-sdlc-playbook/`, { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts?.ready).catch(() => {});

    const geo = await page.evaluate(evaluateMarginGeometryInBrowser, MARGIN_LAYOUT_SPEC);
    const hasVideo = await page.evaluate(() => document.querySelector("video.playbook-embed__video") !== null);
    const minCardWidth = await page.evaluate(() =>
      Math.min(...[...document.querySelectorAll(".mg-card")].map((el) => Math.round(el.getBoundingClientRect().width)))
    );

    assert.equal(geo.layoutMode, vp.expectedMode);
    assert.equal(geo.overflow, false);
    assert.equal(geo.proseMeasureOk, true);
    assert.equal(geo.visibleSpyTargets, 32);
    assert.equal(geo.bands.length, 25);
    assert.equal(hasVideo, true);
    assert.ok(minCardWidth >= 200, `Expected every card width >= 200px, got ${minCardWidth}px`);
    assert.deepEqual(geo.overlaps, []);
    assert.deepEqual(geo.heightViolations, []);
    assert.equal(geo.rootBgColor, MARGIN_LAYOUT_SPEC.lightBgRgb);
    assert.equal(geo.hasThemeButton, false);
    assert.deepEqual(errors, []);

    await context.close();
  });
}

test("ai-native-sdlc-playbook preserves left TOC navigation and Cmd/Ctrl+K search palette", async () => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: "dark",
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/guides/ai-native-sdlc-playbook/`, { waitUntil: "domcontentloaded" });

  await page.locator('[data-spy-link][href="#sd-s4"]').click();
  await page.waitForFunction(() => {
    const el = document.getElementById("sd-s4");
    if (!el) return false;
    const top = el.getBoundingClientRect().top;
    return top >= 0 && top <= 160;
  });

  await page.locator("#site-search").click();
  const cmdInput = page.locator("dialog input, .xxd-cmd input, [role='dialog'] input").first();
  await cmdInput.waitFor({ state: "visible" });
  await cmdInput.fill("托管配置");
  const hit = page.locator("dialog [role='option'], .xxd-cmd [role='option'], [role='dialog'] button").filter({ hasText: "托管配置" }).first();
  await hit.waitFor({ state: "visible" });
  await hit.click();
  await page.waitForFunction(() => decodeURIComponent(location.hash) === "#强监管企业的托管配置方案");

  await context.close();
});
