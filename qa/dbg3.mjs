import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/reflection", { waitUntil: "networkidle" });
const btn = page.getByRole("button", { name: "Begin reflection" });
const box = await btn.boundingBox();
console.log("button box:", JSON.stringify(box));
const top = await page.evaluate(([x, y]) => {
  const el = document.elementFromPoint(x, y);
  return el ? el.tagName + " " + (el.getAttribute("aria-label") || el.textContent?.slice(0, 40)) : "none";
}, [box.x + box.width / 2, box.y + box.height / 2]);
console.log("element at center:", top);
await btn.click({ force: true });
await page.waitForTimeout(2600);
const txt = await page.evaluate(() => document.body.innerText.slice(0, 120));
console.log("after force click:", txt);
await browser.close();
