const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

const OUT = "C:\\exam\\screenshots";
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });

  // 1. 홈
  await page.goto("http://localhost:5173/", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(OUT, "01_home.png"), fullPage: false });
  console.log("1. Home:", page.url(), "title:", await page.title());

  // 2. 메뉴 페이지 - 카드 로드 확인
  await page.goto("http://localhost:5173/menu", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(OUT, "02_menu.png"), fullPage: false });
  const cardCount = await page.locator(".jr-post").count();
  console.log("2. Menu: cards loaded =", cardCount);

  // 3. 장바구니 담기
  const firstCard = page.locator(".jr-add-btn").first();
  const firstCardExists = await firstCard.count();
  if (firstCardExists) {
    await firstCard.click();
    await page.waitForTimeout(400);
    const badge = await page.locator(".jr-cart-badge").textContent().catch(() => "0");
    console.log("3. Cart badge after add:", badge);
    await page.screenshot({ path: path.join(OUT, "03_menu_added.png"), fullPage: false });
  }

  // 4. 장바구니 열기
  await page.locator(".jr-cart-btn").click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, "04_cart_open.png"), fullPage: false });
  const cartItems = await page.locator(".jr-cart-item").count();
  console.log("4. Cart items:", cartItems);

  // 5. 갤러리
  await page.goto("http://localhost:5173/gallery", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(OUT, "05_gallery.png"), fullPage: false });
  console.log("5. Gallery loaded");

  // 6. 주문 페이지 (장바구니 비어있어서 빈 상태)
  await page.goto("http://localhost:5173/order", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(OUT, "06_order_empty.png"), fullPage: false });
  console.log("6. Order (empty cart state)");

  // 7. 메뉴에서 담고 주문 폼 확인
  await page.goto("http://localhost:5173/menu", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await page.locator(".jr-add-btn").first().click();
  await page.waitForTimeout(300);
  await page.goto("http://localhost:5173/order", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, "07_order_form.png"), fullPage: false });
  console.log("7. Order form with item");

  // 8. 위치
  await page.goto("http://localhost:5173/location", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(OUT, "08_location.png"), fullPage: false });
  console.log("8. Location page");

  // 9. 관리자 로그인
  await page.goto("http://localhost:5173/admin/login", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(OUT, "09_admin_login.png"), fullPage: false });
  await page.fill("input[type=password]", "admin1234");
  await page.click("button[type=submit]");
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(OUT, "10_admin_dashboard.png"), fullPage: false });
  console.log("9. Admin dashboard:", page.url());

  // 10. 메뉴 관리
  await page.goto("http://localhost:5173/admin/menu", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, "11_admin_menu.png"), fullPage: false });
  const adminRows = await page.locator("tbody tr").count();
  console.log("10. Admin menu rows:", adminRows);

  await browser.close();
  console.log("Done. Screenshots in:", OUT);
})();
