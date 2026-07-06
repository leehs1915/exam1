const { chromium } = require("playwright");
const fs = require("fs");
const OUT = "C:\\exam\\screenshots";

(async () => {
  const b = await chromium.launch({ headless: true });
  const p = await b.newPage();
  await p.setViewportSize({ width: 1280, height: 800 });

  // 1. 갤러리 빈 상태
  await p.goto("http://localhost:5173/gallery", { waitUntil: "networkidle" });
  await p.waitForTimeout(600);
  await p.screenshot({ path: OUT + "\\G1_gallery_empty.png" });
  console.log("1. Gallery page loaded");

  // 2. URL 입력 후 미리보기
  await p.fill("input[placeholder='예: 대추빵 신제품']", "대추빵 기본");
  await p.fill("input[placeholder='https://example.com/photo.jpg']",
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400");
  await p.locator("input[placeholder='https://example.com/photo.jpg']").blur();
  await p.waitForTimeout(800);
  await p.screenshot({ path: OUT + "\\G2_gallery_preview.png" });
  console.log("2. Preview shown");

  // 3. 등록하기 클릭
  await p.click("button:has-text('등록하기')");
  await p.waitForTimeout(1500);
  await p.screenshot({ path: OUT + "\\G3_gallery_registered.png" });
  const success = await p.locator("text=등록되었습니다").count();
  const imgCount = await p.locator(".jr-gallery-item").count();
  console.log("3. Success msg:", success > 0, "| Gallery items:", imgCount);

  await b.close();
})();
