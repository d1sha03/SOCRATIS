import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(3000);
await p.getByRole("heading", { name: /Seven rooms/ }).scrollIntoViewIfNeeded();
await p.waitForTimeout(1800);
const card = p.locator("section#museum a[aria-label^='Room']").first();
await card.hover();
await p.waitForTimeout(2200);
const cover = await card.evaluate((el) => {
  const cover = el.querySelector("div[class*='group-hover:scale']");
  return cover ? { transform: getComputedStyle(cover).transform, cls: cover.className.slice(0, 80) } : "not found";
});
console.log(JSON.stringify(cover, null, 1));
await b.close();
