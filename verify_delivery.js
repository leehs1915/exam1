const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");
const OUT = "C:\\exam\\screenshots";

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });

  // 1. 메뉴에서 담기
  await page.goto("http://localhost:5173/menu", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.locator(".jr-add-btn").first().click();
  await page.locator(".jr-add-btn").nth(1).click();
  await page.waitForTimeout(300);

  // 2. 주문 페이지
  await page.goto("http://localhost:5173/order", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, "A_order_delivery_form.png"), fullPage: true });
  console.log("A. Order form (delivery)");

  // 3. 폼 입력 후 제출
  await page.fill("input[placeholder='홍길동']", "김대추");
  await page.fill("input[placeholder='010-1234-5678']", "010-9876-5432");
  await page.fill("input[placeholder='받으실 분 성함']", "김배송");
  await page.fill("input[placeholder='12345']", "04524");
  await page.fill("input[placeholder='서울특별시 종로구 인사동길 00']", "서울시 강남구 테헤란로 123");
  await page.fill("input[placeholder='동·호수, 건물명 등']", "101동 202호");
  await page.screenshot({ path: path.join(OUT, "B_order_filled.png") });
  console.log("B. Form filled");

  await page.click("button[type=submit]");
  await page.waitForURL("**/order/ORD-**", { timeout: 8000 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, "C_order_complete.png") });
  console.log("C. Order complete:", page.url());

  // 4. 홈 택배 버튼 확인
  await page.goto("http://localhost:5173/", { waitUntil: "networkidle" });
  const heroText = await page.locator(".jr-hero__cta").textContent();
  console.log("D. Hero CTA text:", heroText?.trim().replace(/\s+/g, ' '));
  await page.screenshot({ path: path.join(OUT, "D_home_delivery_btn.png") });

  await browser.close();
})();
