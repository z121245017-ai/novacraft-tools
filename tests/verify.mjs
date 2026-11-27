import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "/Users/zhufan/Code/today-qa/web-e2e/node_modules/playwright/index.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DOCS_DIR = path.join(ROOT, "docs");

const EXPECTED_ZIPS = [
  "https://github.com/z121245017-ai/tablesnap-extension/releases/download/v1.0.0/tablesnap-extension-v1.0.0.zip",
  "https://github.com/z121245017-ai/chatvault-extension/releases/download/v1.0.0/chatvault-extension-v1.0.0.zip",
  "https://github.com/z121245017-ai/clipscribe-extension/releases/download/v1.0.0/clipscribe-extension-v1.0.0.zip",
  "https://github.com/z121245017-ai/blurshield-extension/releases/download/v1.0.0/blurshield-extension-v1.0.0.zip",
  "https://github.com/z121245017-ai/rednote-guard-extension/releases/download/v1.1.0/rednote-guard-exporter-v1.1.0.zip",
  "https://github.com/z121245017-ai/novaguard-x402-extension/releases/download/v1.1.0/novaguard-x402-extension-v1.1.0.zip"
];

function startDocsServer() {
  const mimeMap = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".png": "image/png"
  };

  const server = http.createServer((req, res) => {
    const reqPath = (req.url || "/").split("?")[0];
    const rel = reqPath === "/" ? "index.html" : reqPath.replace(/^\/+/, "");
    const abs = path.resolve(DOCS_DIR, rel);
    if (!abs.startsWith(DOCS_DIR) || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    const ext = path.extname(abs).toLowerCase();
    res.writeHead(200, { "Content-Type": mimeMap[ext] || "application/octet-stream" });
    fs.createReadStream(abs).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function runViewportCheck(browser, baseUrl, viewport, label) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err.message || String(err));
  });
  page.on("requestfailed", (req) => {
    failedRequests.push(`${req.url()} (${req.failure()?.errorText || "failed"})`);
  });

  await page.goto(baseUrl, { waitUntil: "networkidle" });

  // 1. Default ZH state
  const htmlLangZh = await page.getAttribute("html", "lang");
  assert.equal(htmlLangZh, "zh-CN", `[${label}] default html lang should be zh-CN`);

  const zhHeading = await page.textContent("h1");
  assert.ok(zhHeading && zhHeading.includes("6 款"), `[${label}] ZH hero heading missing`);

  // 2. Check all 6 cards, zip links, icons, and QR image
  const cardCount = await page.locator(".tool-card").count();
  assert.equal(cardCount, 6, `[${label}] expected 6 tool cards, got ${cardCount}`);

  const zipHrefs = await page.locator(".tool-card a[href$='.zip']").evaluateAll((els) =>
    els.map((el) => el.getAttribute("href"))
  );
  assert.deepEqual(zipHrefs, EXPECTED_ZIPS, `[${label}] zip hrefs mismatch`);

  const imgChecks = await page.locator("img").evaluateAll((imgs) =>
    imgs.map((img) => ({
      src: img.getAttribute("src"),
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight
    }))
  );
  assert.equal(imgChecks.length, 7, `[${label}] expected 7 images (6 icons + 1 coffee QR)`);
  for (const img of imgChecks) {
    assert.ok(img.complete && img.naturalWidth > 0, `[${label}] broken image: ${img.src}`);
  }

  // 3. Zero horizontal overflow in ZH
  const zhOverflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth
  }));
  assert.ok(
    zhOverflow.scrollWidth <= zhOverflow.innerWidth,
    `[${label}] ZH horizontal overflow: ${zhOverflow.scrollWidth} > ${zhOverflow.innerWidth}`
  );

  // 4. Category filter check
  await page.click('.filter-btn[data-filter="ai"]');
  const visibleAiCards = await page.locator(".tool-card:not(.hidden)").count();
  assert.equal(visibleAiCards, 2, `[${label}] AI filter should show 2 cards`);
  await page.click('.filter-btn[data-filter="all"]');
  const visibleAllCards = await page.locator(".tool-card:not(.hidden)").count();
  assert.equal(visibleAllCards, 6, `[${label}] All filter should restore 6 cards`);

  // 5. Language toggle ZH -> EN -> ZH
  await page.click("#langToggle");
  const htmlLangEn = await page.getAttribute("html", "lang");
  assert.equal(htmlLangEn, "en", `[${label}] toggled html lang should be en`);
  const enHeading = await page.textContent("h1");
  assert.ok(enHeading && enHeading.includes("6 local-first Chrome utilities"), `[${label}] EN hero heading missing`);

  const enOverflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth
  }));
  assert.ok(
    enOverflow.scrollWidth <= enOverflow.innerWidth,
    `[${label}] EN horizontal overflow: ${enOverflow.scrollWidth} > ${enOverflow.innerWidth}`
  );

  // Toggle back to ZH
  await page.click("#langToggle");
  assert.equal(await page.getAttribute("html", "lang"), "zh-CN", `[${label}] toggle back to zh-CN failed`);

  assert.deepEqual(consoleErrors, [], `[${label}] console errors: ${consoleErrors.join("; ")}`);
  assert.deepEqual(pageErrors, [], `[${label}] page errors: ${pageErrors.join("; ")}`);
  assert.deepEqual(failedRequests, [], `[${label}] failed requests: ${failedRequests.join("; ")}`);

  await context.close();
  return {
    label,
    viewport,
    cardCount,
    zipCount: zipHrefs.length,
    qrNaturalWidth: imgChecks.find((i) => i.src.includes("wechat-coffee-light.png"))?.naturalWidth || 0,
    zhOverflow,
    enOverflow,
    consoleErrors: 0,
    pageErrors: 0
  };
}

async function main() {
  const { server, baseUrl } = await startDocsServer();
  const browser = await chromium.launch({ headless: true });
  try {
    const desktop = await runViewportCheck(browser, baseUrl, { width: 1280, height: 800 }, "Desktop-1280x800");
    const mobile = await runViewportCheck(browser, baseUrl, { width: 390, height: 844 }, "Mobile-390x844");
    console.log(JSON.stringify({ ok: true, results: [desktop, mobile] }, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
