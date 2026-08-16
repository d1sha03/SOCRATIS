import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3000/collective", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(2500);
const map = p.locator("[data-map=disagreement]");
await map.scrollIntoViewIfNeeded();
await p.waitForTimeout(600);
const chips = map.locator("button");
// hover chip 0 (Institutional Trust)
await chips.nth(0).hover();
await p.waitForTimeout(900);
console.log("caption after hover:", (await map.locator("p[aria-live]").textContent()).trim());
console.log("chip0 pressed:", await chips.nth(0).getAttribute("aria-pressed"));
// move away
await p.mouse.move(5, 5);
await p.waitForTimeout(600);
console.log("caption after leave:", (await map.locator("p[aria-live]").textContent()).trim());
// keyboard: focus chip 2
await chips.nth(2).focus();
await p.waitForTimeout(500);
console.log("caption after focus chip2:", (await map.locator("p[aria-live]").textContent()).trim());
await b.close();
