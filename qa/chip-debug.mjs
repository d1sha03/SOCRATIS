import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3000/collective", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(2500);
const map = p.locator("[data-map=disagreement]");
await map.scrollIntoViewIfNeeded();
await p.waitForTimeout(800);
const chip = map.locator("button").nth(0);
const box = await chip.boundingBox();
console.log("chip box:", JSON.stringify(box));
const topEl = await p.evaluate(([x, y]) => {
  const el = document.elementFromPoint(x, y);
  return el ? el.tagName + "." + (el.className || "").toString().slice(0, 50) + " | text: " + (el.textContent || "").slice(0, 30) : "none";
}, [box.x + box.width / 2, box.y + box.height / 2]);
console.log("element at chip center:", topEl);
// also check chip visibility
console.log("chip visible:", await chip.isVisible());
console.log("chip z:", await chip.evaluate((el) => getComputedStyle(el).zIndex));
await b.close();
