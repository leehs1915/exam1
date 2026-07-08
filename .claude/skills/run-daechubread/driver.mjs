// Playwright smoke driver for daechubread (대추빵 가게).
// Usage: node .claude/skills/run-daechubread/driver.mjs [baseUrl]
// Requires: `npx playwright install chromium` once, and both dev servers
// (worker on :8787, frontend on :5173) already running.
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "screenshots");
fs.mkdirSync(OUT, { recursive: true });

const BASE_URL = process.argv[2] || "http://localhost:5173";

const consoleErrors = [];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });

  const shot = (name) => page.screenshot({ path: path.join(OUT, name) });

  // 1. Home
  await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
  await shot("01_home.png");
  console.log("[1] home loaded, title:", await page.title());

  // 2. Menu — proves the worker API (/api/menu) answered with data
  await page.goto(BASE_URL + "/menu", { waitUntil: "networkidle" });
  await page.waitForSelector(".jr-post", { timeout: 10000 });
  const cardCount = await page.locator(".jr-post").count();
  await shot("02_menu.png");
  console.log("[2] menu cards loaded:", cardCount);

  // 3. Add first item to cart
  const addBtn = page.locator(".jr-add-btn").first();
  if (await addBtn.count()) {
    await addBtn.click();
    await page.waitForTimeout(300);
    const badge = await page.locator(".jr-cart-badge").textContent().catch(() => null);
    console.log("[3] cart badge after add:", badge);
  }
  await shot("03_menu_added.png");

  await browser.close();

  console.log("\nScreenshots ->", OUT);
  if (consoleErrors.length) {
    console.log("\nConsole errors seen:");
    for (const e of consoleErrors) console.log(" -", e);
    process.exitCode = 1;
  } else {
    console.log("\nNo console errors.");
  }
})();
