import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(3000);
await p.getByRole("heading", { name: /Seven rooms/ }).scrollIntoViewIfNeeded();
await p.waitForTimeout(1800);
const card = p.locator("section#museum a[aria-label^='Room']").first();
const before = await card.evaluate((el) => getComputedStyle(el).transform);
const titleColorBefore = await card.evaluate((el) => getComputedStyle(el.querySelector("p.font-newspaper")).color);
await card.hover();
await p.waitForTimeout(900);
const after = await card.evaluate((el) => getComputedStyle(el).transform);
const titleColorAfter = await card.evaluate((el) => getComputedStyle(el.querySelector("p.font-newspaper")).color);
console.log("card transform:", before, "->", after);
console.log("title color:", titleColorBefore, "->", titleColorAfter);
console.log("LIFT:", before !== after ? "YES" : "NO");
console.log("TITLE ILLUMINATES:", titleColorBefore !== titleColorAfter ? "YES" : "NO");
// cover scale on hover
const coverScale = await card.evaluate((el) => {
  const cover = el.querySelector("div[style*='aspectRatio'] > div[class*='transition-transform']");
  return cover ? getComputedStyle(cover).transform : "none";
});
console.log("cover transform:", coverScale);
// wall color
const wall = await p.evaluate(() => {
  const sec = document.querySelector("section#museum");
  const wallEl = sec.querySelector("div[style*='linear-gradient']");
  return wallEl ? wallEl.getAttribute("style").slice(0, 60) : "n/a";
});
console.log("wall:", wall);
await b.close();
