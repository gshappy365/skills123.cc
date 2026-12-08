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
};
let browser;
let server;
let baseUrl;
before(async () => {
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
test("development package supports desktop browsing, filtering and search", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${baseUrl}/packages/development/`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".skill-row").count(), 37);
  assert.match(await page.locator(".skill-row.is-selected").innerText(), /ask-matt/);
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "ask-matt");
  assert.match(
    await page.locator(".workspace-detail .detail-summary").innerText(),
    /推荐合适的技能或流程/
  );
  assert.deepEqual(await page.locator("#group-filters button").allTextContents(), [
    "软件工程",
    "进行中",
    "效率方法",
    "工具配置",
  ]);
  await page.getByRole("button", { name: "软件工程", exact: true }).click();
  assert.equal(await page.locator(".skill-row").count(), 20);
  await page.locator("#skill-search").fill("prototype");
  assert.equal(await page.locator(".skill-row").count(), 1);
  assert.match(await page.locator(".skill-row.is-selected").innerText(), /prototype/);
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "prototype");
  await page.locator("#skill-search").fill("一次性原型");
  assert.equal(await page.locator(".skill-row").count(), 1);
  assert.match(await page.locator(".skill-row.is-selected").innerText(), /prototype/);
  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  assert.equal(horizontalOverflow, false);
  await page.close();
});
test("PStack package loads its Cursor plugin details and all 51 skills", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${baseUrl}/packages/pstack/`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#package-name").innerText(), "PStack 工程技能包");
  assert.equal(await page.locator(".skill-row").count(), 51);
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "architect");
  assert.deepEqual(await page.locator("#group-filters button").allTextContents(), [
    "工作流与协作",
    "工程原则",
    "质量与验证",
    "写作与表达",
    "产品与界面",
  ]);
  assert.equal(await page.locator(".package-install-row code").innerText(), "/add-plugin pstack");
  assert.equal(await page.getByRole("link", { name: "PStack 新手教程" }).getAttribute("href"), "/guides/pstack/");
  await page.getByRole("button", { name: "质量与验证", exact: true }).click();
  assert.equal(await page.locator(".skill-row").count(), 8);
  await page.locator("#skill-search").fill("验证关键假设");
  assert.equal(await page.locator(".skill-row").count(), 1);
  assert.match(await page.locator(".skill-row.is-selected").innerText(), /blast-radius/);
  await page.close();
});
test("PStack tutorial loads its subpath assets and navigates to a lesson", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 850 } });
  const failed = [];
  page.on("response", (response) => {
    if (response.url().startsWith(`${baseUrl}/guides/pstack/`) && response.status() >= 400) {
      failed.push(`${response.status()} ${response.url()}`);
    }
  });
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  await page.locator('#topic-guides a[href="/guides/pstack/"]').click();
  await page.waitForLoadState("networkidle");
  assert.equal(new URL(page.url()).pathname, "/guides/pstack/");
  assert.ok(await page.locator('link[href*="/guides/pstack/xxd/xxd.css"]').count());
  await page.locator('a[href="/guides/pstack/guide/0-what/"]').first().click();
  await page.waitForLoadState("networkidle");
  assert.equal(new URL(page.url()).pathname, "/guides/pstack/guide/0-what/");
  assert.deepEqual(failed, []);
  await page.close();
});
test("PStack tutorial mobile menu opens and closes", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${baseUrl}/guides/pstack/`, { waitUntil: "networkidle" });
  const menu = page.locator("#site-menu");
  await menu.click();
  assert.equal(await menu.getAttribute("aria-expanded"), "true");
  assert.equal(await page.locator("#site-nav").getAttribute("data-open"), "");
  await page.locator("#site-nav-scrim").click({ position: { x: 380, y: 200 } });
  assert.equal(await menu.getAttribute("aria-expanded"), "false");
  assert.deepEqual(errors, []);
  await page.close();
});

test("dsh tutorial supports discovery, subpath search and mobile navigation", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const errors = [];
  const failed = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.url().startsWith(`${baseUrl}/guides/dsh-superagent/`) && response.status() >= 400) {
      failed.push(`${response.status()} ${response.url()}`);
    }
  });
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  await page.getByPlaceholder("搜索技能包、技能或 /command").fill("dsh-superagent");
  await page.locator('.guide-result[href="/guides/dsh-superagent/"]').click();
  await page.waitForLoadState("networkidle");
  assert.equal(new URL(page.url()).pathname, "/guides/dsh-superagent/");
  const menu = page.locator("#site-menu");
  await menu.click();
  assert.equal(await menu.getAttribute("aria-expanded"), "true");
  await page.locator('#site-nav a[href="/guides/dsh-superagent/start/"]').click();
  await page.waitForLoadState("networkidle");
  assert.equal(new URL(page.url()).pathname, "/guides/dsh-superagent/start/");
  await page.locator("#site-search").click();
  const search = page.getByPlaceholder("搜概念、命令、报错、场景……");
  await search.fill("新手最容易踩的");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/guides/dsh-superagent/reference/pitfalls/");
  assert.equal(new URL(page.url()).pathname, "/guides/dsh-superagent/reference/pitfalls/");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
  assert.deepEqual(errors, []);
  assert.deepEqual(failed, []);
  await page.close();
});

test("dsh tutorial desktop loads local assets, links and section search", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 850 } });
  const errors = [];
  const failed = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.url().startsWith(`${baseUrl}/guides/dsh-superagent/`) && response.status() >= 400) failed.push(response.url());
  });
  await page.goto(`${baseUrl}/guides/dsh-superagent/faq/`, { waitUntil: "networkidle" });
  const sections = page.waitForResponse((response) => {
    const url = new URL(response.url());
    return url.pathname === "/guides/dsh-superagent/search-sections.json" && /^[a-f0-9]{16}$/.test(url.searchParams.get("v") || "");
  });
  await page.locator('.xxd-prose a[href="/guides/dsh-superagent/start/"]').first().click();
  await page.waitForURL("**/guides/dsh-superagent/start/");
  await page.locator("#site-search").focus();
  await sections;
  await page.locator("#site-search").click();
  await page.getByPlaceholder("搜概念、命令、报错、场景……").fill("判断与行为");
  await page.getByRole("option").filter({ hasText: "新手最容易踩的 12 个坑 › 判断与行为" }).click();
  await page.waitForURL("**/guides/dsh-superagent/reference/pitfalls/#sec-2");
  assert.deepEqual(errors, []);
  assert.deepEqual(failed, []);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
  await page.close();
});

test("craft-anything tutorial is reachable from home and its subpath assets load", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const errors = [];
  const failed = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.url().startsWith(`${baseUrl}/guides/craft-anything/`) && response.status() >= 400) {
      failed.push(`${response.status()} ${response.url()}`);
    }
  });
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  // 从首页专题行进入新专题；窄屏下专题行在主内容里，不用展开目录。
  await page.locator('.topic-guide-row[href="/guides/craft-anything/"]').click();
  await page.waitForLoadState("networkidle");
  assert.equal(new URL(page.url()).pathname, "/guides/craft-anything/");
  await page.locator("#site-menu").click();
  assert.equal(await page.locator("#site-menu").getAttribute("aria-expanded"), "true");
  await page.locator('#site-nav a[href="/guides/craft-anything/start/"]').click();
  await page.waitForLoadState("networkidle");
  assert.equal(new URL(page.url()).pathname, "/guides/craft-anything/start/");
  await page.locator("#site-search").click();
  await page.getByPlaceholder("搜概念、命令、报错、场景……").fill("证据台账");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/guides/craft-anything/wiki/ledger/");
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth),
    false
  );
  assert.deepEqual(errors, []);
  assert.deepEqual(failed, []);
  await page.close();
});

test("grouped navigation searches owned skills and restores search on back", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 850 } });
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  assert.deepEqual(await page.locator(".package-index-group h2").allTextContents(), [
    "开发",
    "研究",
  ]);
  assert.equal(await page.locator(".package-index-group.is-coming-soon").count(), 0);
  assert.equal(
    await page.locator(".package-index-group.is-coming-soon a").count(),
    0
  );
  await page.getByPlaceholder("搜索技能包、技能或 /command").fill("prototype");
  assert.equal(await page.locator(".catalogue-result.skill-result").count(), 2);
  assert.match(
    await page.locator(".catalogue-result.skill-result").nth(0).innerText(),
    /归属 · Mattpocock 技能包/
  );
  assert.match(
    await page.locator(".catalogue-result.skill-result").nth(1).innerText(),
    /归属 · PStack 工程技能包/
  );
  await page.locator(".catalogue-result.skill-result").nth(0).click();
  assert.equal(new URL(page.url()).searchParams.get("skill"), "prototype");
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "prototype");
  await page.goBack({ waitUntil: "networkidle" });
  assert.equal(new URL(page.url()).searchParams.get("q"), "prototype");
  assert.equal(
    await page.getByPlaceholder("搜索技能包、技能或 /command").inputValue(),
    "prototype"
  );
  assert.equal(await page.locator(".catalogue-result.skill-result").count(), 2);
  await page.getByPlaceholder("搜索技能包、技能或 /command").fill("serenity");
  assert.match(
    await page.locator(".catalogue-result.skill-result").innerText(),
    /归属 · Serenity.skill/
  );
  await page.locator(".catalogue-result.skill-result").click();
  assert.equal(new URL(page.url()).searchParams.get("skill"), "serenity-skill");
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "Serenity.skill");
  assert.match(await page.locator(".skill-row.is-selected").innerText(), /serenity-skill/);
  await page.close();
});
test("workspace direct URL and browser history resolve the same selected skill", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 850 } });
  await page.goto(`${baseUrl}/packages/development/?skill=prototype`, {
    waitUntil: "networkidle",
  });
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "prototype");
  await page.locator('[data-skill-id="ask-matt"]').click();
  assert.equal(new URL(page.url()).searchParams.get("skill"), "ask-matt");
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "ask-matt");
  await page.goBack();
  assert.equal(new URL(page.url()).searchParams.get("skill"), "prototype");
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "prototype");
  await page.close();
});
test("research package uses the shared workspace and exposes Serenity reading context", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 850 } });
  await page.goto(
    `${baseUrl}/packages/investment-research/?skill=serenity-skill`,
    { waitUntil: "networkidle" }
  );
  assert.equal(await page.locator("#package-name").innerText(), "Serenity.skill");
  assert.equal(await page.locator(".skill-row").count(), 1);
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "Serenity.skill");
  assert.equal(await page.locator(".relationship-row").count(), 3);
  assert.equal(
    await page.locator(".reading-link").getAttribute("href"),
    "/packages/investment-research/skills/serenity-skill/"
  );
  await page.locator("#skill-search").fill("证据验证");
  assert.equal(await page.locator(".skill-row").count(), 1);
  await page.getByRole("button", { name: "行业研究", exact: true }).click();
  assert.equal(await page.locator(".skill-row").count(), 1);
  await page.close();
});
test("Shopify 专题在全局搜索中只显示入口，专题内搜索正确隐藏文章", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  await page.getByPlaceholder("搜索技能包、技能或 /command").fill("Liquid");
  assert.equal(await page.locator(".catalogue-result.guide-result").count(), 1);
  await page.locator(".catalogue-result.guide-result").click();
  await page.waitForLoadState("networkidle");
  assert.equal(await page.locator("[data-guide-card]").count(), 157);
  await page.getByPlaceholder("搜索 Shopify、SEO、Liquid…").fill("SEO");
  const visibleCards = page.locator("[data-guide-card]:visible");
  assert.ok((await visibleCards.count()) > 0);
  assert.ok((await visibleCards.count()) < 157);
  await assert.doesNotReject(
    page.getByText("Shopify Google SEO 完全指南", { exact: true }).waitFor()
  );
  assert.equal(
    await page.locator("[data-guide-card][hidden]").first().evaluate(
      (node) => getComputedStyle(node).display
    ),
    "none"
  );
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    ),
    false
  );
  await page.close();
});
test("Shopify 深层技术文章可直达并保留代码与表格阅读结构", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 850 } });
  await page.goto(`${baseUrl}/guides/shopify-handbook/liquid/getting-started/`, {
    waitUntil: "networkidle",
  });
  assert.match(await page.locator(".guide-article h1").innerText(), /Liquid/);
  assert.ok((await page.locator(".article-content pre code").count()) > 0);
  assert.ok((await page.locator(".article-content table").count()) > 0);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    ),
    false
  );
  await page.close();
});
test("research package opens Serenity detail in the mobile drawer", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${baseUrl}/packages/investment-research/`, {
    waitUntil: "networkidle",
  });
  await page.locator('[data-skill-id="serenity-skill"]').click();
  await page.waitForTimeout(220);
  assert.equal(
    await page
      .locator(".workspace-detail")
      .evaluate((node) => node.classList.contains("is-open")),
    true
  );
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "Serenity.skill");
  assert.equal(await page.locator(".workspace-detail .reading-link").count(), 1);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    ),
    false
  );
  await page.close();
});
test("mobile Serenity deep links open the selected detail drawer", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(
    `${baseUrl}/packages/investment-research/?skill=serenity-skill`,
    { waitUntil: "networkidle" }
  );
  assert.equal(
    await page
      .locator(".workspace-detail")
      .evaluate((node) => node.classList.contains("is-open")),
    true
  );
  assert.equal(await page.locator(".reading-link").isVisible(), true);
  await page.close();
});
test("mobile detail drawer closes without losing workspace selection", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${baseUrl}/packages/development/`, { waitUntil: "networkidle" });
  await page.locator('[data-skill-id="implement"]').click();
  await page.waitForTimeout(220);
  assert.equal(await page.locator(".workspace-detail").evaluate((node) => node.classList.contains("is-open")), true);
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "implement");
  const directoryPosition = await page.evaluate(() => window.scrollY);
  await page.locator("#detail-close").click();
  await page.waitForTimeout(220);
  assert.equal(await page.locator(".workspace-detail").evaluate((node) => node.classList.contains("is-open")), false);
  assert.match(await page.locator(".skill-row.is-selected").innerText(), /implement/);
  assert.equal(await page.evaluate(() => window.scrollY), directoryPosition);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    ),
    false
  );
  await page.close();
});
test("Serenity full reading returns to the complete research workspace state", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 240 } });
  await page.goto(`${baseUrl}/packages/investment-research/`, {
    waitUntil: "networkidle",
  });
  await page.locator("#skill-search").fill("证据验证");
  await page.getByRole("button", { name: "行业研究", exact: true }).click();
  await page.getByRole("button", { name: "已发布", exact: true }).click();
  const directoryPosition = await page.evaluate(() => {
    window.scrollTo(0, document.documentElement.scrollHeight);
    return window.scrollY;
  });
  await page.locator('[data-skill-id="serenity-skill"]').click();
  await page.locator(".reading-link").click();
  await page.waitForLoadState("networkidle");
  assert.match(page.url(), /\/skills\/serenity-skill\//);
  assert.equal(await page.locator(".package-reading-bar").count(), 1);
  assert.match(await page.locator("main").innerText(), /Serenity 是什么/);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    ),
    false
  );
  await page.locator("#returnToWorkspace").click();
  await page.waitForLoadState("networkidle");
  assert.equal(await page.locator("#skill-search").inputValue(), "证据验证");
  assert.equal(
    await page.getByRole("button", { name: "行业研究", exact: true }).getAttribute("aria-pressed"),
    "true"
  );
  assert.equal(
    await page.getByRole("button", { name: "已发布", exact: true }).getAttribute("aria-pressed"),
    "true"
  );
  assert.match(await page.locator(".skill-row.is-selected").innerText(), /serenity-skill/);
  assert.ok(directoryPosition > 0);
  assert.ok(
    Math.abs((await page.evaluate(() => window.scrollY)) - directoryPosition) <= 2
  );
  await page.close();
});
test("direct Serenity reading has a package return path and stable browser history", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 850 } });
  await page.goto(
    `${baseUrl}/packages/investment-research/skills/serenity-skill/`,
    { waitUntil: "networkidle" }
  );
  assert.equal(
    new URL(await page.locator("#returnToWorkspace").getAttribute("href")).searchParams.get("skill"),
    "serenity-skill"
  );
  await page.locator("#returnToWorkspace").click();
  await page.waitForLoadState("networkidle");
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "Serenity.skill");
  await page.goBack({ waitUntil: "networkidle" });
  assert.match(page.url(), /\/skills\/serenity-skill\/$/);
  await page.goForward({ waitUntil: "networkidle" });
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "Serenity.skill");
  await page.close();
});

test("Addy Osmani package shows all 25 skills", async () => {
 const page=await browser.newPage();
 await page.goto(`${baseUrl}/packages/addyosmani-agent-skills/?skill=test-driven-development`,{waitUntil:"networkidle"});
 assert.equal(await page.locator("#package-name").innerText(),"Addy Osmani 工程技能包");
 assert.equal(await page.locator(".skill-row").count(),25);
 assert.equal(await page.locator(".workspace-detail h2").innerText(),"test-driven-development");
 await page.close();
});

test("relationship graph maps the whole package and opens skill details", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${baseUrl}/packages/waza/`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".skill-row").count(), 8);
  assert.equal(await page.locator("#skill-graph").isHidden(), true);
  await page.getByRole("button", { name: "关系图" }).click();
  assert.equal(await page.locator("#skill-graph").isVisible(), true);
  assert.equal(await page.locator(".skill-graph-chip").count(), 8);
  assert.equal(new URL(page.url()).searchParams.get("view"), "graph");
  assert.equal(await page.locator(".skill-graph-direction").count(), 4);
  await page.locator('.skill-graph-chip[data-skill-id="check"]').click();
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "Check");
  assert.equal(new URL(page.url()).searchParams.get("skill"), "check");
  assert.equal(await page.locator(".skill-graph-chip.is-selected").count(), 1);
  await page.locator('.skill-graph-chip[data-skill-id="ui"]').focus();
  await page.keyboard.press("Enter");
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "UI");
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    ),
    false
  );
  await page.getByRole("button", { name: "目录", exact: true }).click();
  assert.equal(await page.locator("#skill-graph").isHidden(), true);
  assert.equal(await page.locator(".skill-row").count(), 8);
  assert.equal(new URL(page.url()).searchParams.get("view"), null);
  await page.close();
});
test("workbench architecture renders on home and its own page", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".workbench-strip > li").count(), 7);
  assert.match(await page.locator(".workbench-strip > li").first().innerText(), /业务层/);
  assert.match(await page.locator(".workbench-strip > li").nth(1).innerText(), /IM 沟通层/);
  assert.match(await page.locator(".workbench-strip > li").nth(2).innerText(), /Personal Agent 层/);
  await page.locator(".workbench-strip a").nth(5).click();
  await page.waitForSelector(".workbench-layer");
  assert.equal(new URL(page.url()).pathname, "/workbench/");
  assert.equal(new URL(page.url()).hash, "#composition");
  assert.equal(await page.locator(".workbench-layer").count(), 7);
  assert.equal(await page.locator(".workbench-connector").count(), 6);
  assert.equal(await page.locator(".is-target").getAttribute("id"), "composition");
  const nodeCount = await page.locator(".workbench-node").count();
  const siteNodeCount = await page.locator(".workbench-node.has-site").count();
  assert.ok(siteNodeCount > 0 && siteNodeCount < nodeCount);
  // 来自图片的三条流向（业务↔IM 两条、编排→Harness 一条）不标「推断」，其余六条标。
  assert.equal(await page.locator(".workbench-stack .workbench-inferred").count(), 6);
  // Personal Agent 层在第 3 位，Muse 在其中；CAD 两个官网都带标签。
  assert.match(await page.locator(".workbench-layer").nth(2).getAttribute("id"), /personal-agent/);
  assert.equal(await page.locator("#personal-agent #node-muse a").getAttribute("href"), "https://muse.ai");
  assert.deepEqual(
    await page.locator("#node-cad .workbench-node-site a").evaluateAll((as) => as.map((a) => [a.innerText, a.href])),
    [["嘉立创FA", "https://xc.jlcfa.com/"], ["乐玩 DIY", "https://lewandiy.com/"]]
  );
  assert.equal(await page.locator("#workbench-unmapped").innerText(), "");
  await page.locator("#workbench-site-toggle").click();
  assert.equal(await page.locator("#workbench-site-toggle").getAttribute("aria-pressed"), "true");
  assert.equal(
    await page.locator(".workbench-stack.is-site-only .workbench-node:not(.has-site)").count(),
    nodeCount - siteNodeCount
  );
  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  assert.equal(horizontalOverflow, false);

  // 业务层的「资产调研」是站内节点：点名称进入列表页，列出它引用的技能包。
  await page.goto(`${baseUrl}/workbench/#node-asset-research`, { waitUntil: "networkidle" });
  await page.waitForSelector(".workbench-layer");
  assert.equal(await page.locator(".is-target").getAttribute("id"), "node-asset-research");
  await page.locator("#node-asset-research .workbench-node-name").click();
  await page.waitForSelector("#workbench-list .package-index-row");
  assert.equal(new URL(page.url()).pathname, "/workbench/asset-research/");
  const listRows = page.locator("#workbench-list .package-index-row");
  assert.equal(await listRows.count(), 5);
  assert.deepEqual(
    await listRows.evaluateAll((rows) => rows.map((row) => row.getAttribute("href"))),
    [
      "/packages/wigolo/",
      "/packages/last30days/",
      "/packages/investment-research/",
      "/packages/web-access/",
      "/packages/ego-lite/",
    ]
  );
  assert.equal(await page.locator("#workbench-list").getAttribute("aria-busy"), "false");
  await listRows.nth(2).click();
  await page.waitForLoadState("networkidle");
  assert.equal(new URL(page.url()).pathname, "/packages/investment-research/");
  await page.close();

  // workbench.json 慢或挂起时，技能包目录照常先渲染。
  const slow = await browser.newPage({ viewport: { width: 1280, height: 850 } });
  let releaseWorkbench;
  await slow.route("**/assets/data/workbench.json*", (route) => {
    releaseWorkbench = () => route.continue();
  });
  await slow.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded" });
  await slow.waitForSelector(".package-index-row");
  assert.equal(await slow.locator(".workbench-strip > li").count(), 0);
  releaseWorkbench();
  await slow.waitForSelector(".workbench-strip > li");
  assert.equal(await slow.locator(".workbench-strip > li").count(), 7);
  await slow.close();

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  await mobile.locator("#catalogue-query").fill("grok build");
  assert.equal(await mobile.locator("#workbench-strip").isHidden(), true);
  assert.equal(await mobile.locator(".workbench-result").getAttribute("href"), "/workbench/#node-grok-build");
  assert.match(
    await mobile.locator(".workbench-result").innerText().then((text) => text.replace(/\s+/g, " ")),
    /^工作台架构 Grok Build .*Harness 层$/
  );
  await mobile.locator(".workbench-result").click();
  await mobile.waitForSelector(".workbench-layer");
  assert.equal(await mobile.locator(".is-target").getAttribute("id"), "node-grok-build");
  const mobileOverflow = await mobile.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  assert.equal(mobileOverflow, false);
  // 无法解析的锚点不高亮任何内容，也不能让整页变成报错。
  await mobile.goto(`${baseUrl}/workbench/#%`, { waitUntil: "networkidle" });
  await mobile.waitForSelector(".workbench-layer");
  assert.equal(await mobile.locator(".workbench-layer").count(), 7);
  assert.equal(await mobile.locator(".is-target").count(), 0);
  assert.equal(await mobile.locator(".workbench-load-error").count(), 0);
  await mobile.close();
});

test("a direct graph URL opens the relationship map with the requested selection", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${baseUrl}/packages/development/?view=graph&skill=prototype`, {
    waitUntil: "networkidle",
  });
  assert.equal(await page.locator("#skill-graph").isVisible(), true);
  assert.equal(await page.locator(".skill-graph-chip").count(), 37);
  assert.equal(await page.locator(".skill-graph-chip.is-selected").count(), 1);
  assert.match(
    await page.locator(".skill-graph-chip.is-selected").getAttribute("class"),
    /is-selected/
  );
  assert.equal(await page.locator(".workspace-detail h2").innerText(), "prototype");
  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  assert.equal(horizontalOverflow, false);
  await page.close();
});
