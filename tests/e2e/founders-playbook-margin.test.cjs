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
  ({ MARGIN_LAYOUT_SPEC, evaluateMarginGeometryInBrowser } = await import(
    "../../scripts/margin-bands.mjs"
  ));

  server = createServer(async (request, response) => {
    try {
      const requestPath = decodeURIComponent(new URL(request.url, "http://local").pathname);
      const relativePath = requestPath.endsWith("/")
        ? `${requestPath}index.html`
        : requestPath;
      const filePath = path.resolve(siteRoot, `.${relativePath}`);
      if (!filePath.startsWith(`${siteRoot}${path.sep}`)) {
        response.writeHead(403).end("Forbidden");
        return;
      }
      const body = await readFile(filePath);
      response.writeHead(200, {
        "content-type": contentTypes[path.extname(filePath)] || "application/octet-stream",
      });
      response.end(body);
    } catch {
      const requestPath = decodeURIComponent(new URL(request.url, "http://local").pathname);
      if (requestPath === "/favicon.ico") {
        response.writeHead(204).end();
        return;
      }
      response.writeHead(404).end("Not found");
    }
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
  await new Promise((resolve) => server?.close(resolve));
});

const VIEWPORTS = [
  { width: 1600, height: 900, expectedMode: "rail" },
  { width: 1440, height: 900, expectedMode: "rail" },
  { width: 1320, height: 900, expectedMode: "rail" },
  { width: 1280, height: 800, expectedMode: "inline" },
  { width: 390, height: 844, expectedMode: "inline", isMobile: true, hasTouch: true },
];

for (const vp of VIEWPORTS) {
  test(`founders-playbook margin bands geometry & light Kami lock at ${vp.width}x${vp.height}`, async () => {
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

    await page.goto(`${baseUrl}/guides/founders-playbook/`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts?.ready).catch(() => {});

    const geo = await page.evaluate(evaluateMarginGeometryInBrowser, MARGIN_LAYOUT_SPEC);

    assert.equal(geo.layoutMode, vp.expectedMode);
    assert.equal(geo.overflow, false);
    assert.equal(geo.proseMeasureOk, true);
    assert.equal(geo.visibleSpyTargets, 79);
    assert.equal(geo.bands.length, 35);
    assert.deepEqual(geo.overlaps, []);
    assert.deepEqual(geo.heightViolations, []);
    assert.equal(geo.rootBgColor, MARGIN_LAYOUT_SPEC.lightBgRgb);
    assert.equal(geo.hasThemeButton, false);
    assert.deepEqual(errors, []);

    await context.close();
  });
}

test("founders-playbook preserves left TOC scroll-spy and Cmd/Ctrl+K search palette", async () => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: "dark",
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/guides/founders-playbook/`, { waitUntil: "networkidle" });

  await page.locator('[data-spy-link][href="#ch-mvp"]').click();
  await page.waitForFunction(() => {
    const el = document.getElementById("ch-mvp");
    const active = [...document.querySelectorAll("[data-spy-link].is-active")].at(-1);
    if (!el || !active) return false;
    const top = el.getBoundingClientRect().top;
    return top >= 0 && top <= 140 && active.getAttribute("href") === "#ch-mvp";
  });
  const mvpTop = await page.locator("#ch-mvp").evaluate((el) => el.getBoundingClientRect().top);
  assert.ok(mvpTop >= 0 && mvpTop <= 140, `Expected #ch-mvp near top, got ${mvpTop}`);
  const activeHref = await page
    .locator("[data-spy-link].is-active")
    .last()
    .getAttribute("href");
  assert.equal(activeHref, "#ch-mvp");

  await page.keyboard.press("Control+k");
  await page.locator("#palette[data-open]").waitFor({ state: "visible" });
  await page.locator("#palette-input").fill("安全审查");
  const hits = page.locator("#palette-list a");
  assert.ok((await hits.count()) >= 1);
  await hits.first().click();
  await page.locator("#palette[data-open]").waitFor({ state: "hidden" });
  await page.waitForFunction(() => {
    const el = document.getElementById("用户上手前-先过安全审查关");
    if (!el) return false;
    const top = el.getBoundingClientRect().top;
    return top >= 0 && top <= 140;
  });
  assert.equal(await page.locator("#palette").getAttribute("data-open"), null);
  const secTop = await page
    .locator("#用户上手前-先过安全审查关")
    .evaluate((el) => el.getBoundingClientRect().top);
  assert.ok(secTop >= 0 && secTop <= 140, `Expected target heading near top, got ${secTop}`);

  await page.locator("#search").click();
  await page.locator("#palette[data-open]").waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#palette").getAttribute("data-open"), null);

  await context.close();
});
