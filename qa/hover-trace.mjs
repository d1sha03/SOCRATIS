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
// add listeners
await p.evaluate(() => {
  window.__events = [];
  const log = (e) => window.__events.push(e.type + "@" + e.target.tagName + "." + ((e.target.className||"").toString().slice(0,20)));
  ["pointerover","pointerenter","pointermove","mouseover","mouseenter","mousemove","focusin"].forEach((t) => window.addEventListener(t, log, true));
});
await p.mouse.move(box.x + box.width/2, box.y + box.height/2);
await p.waitForTimeout(400);
const evs = await p.evaluate(() => window.__events.slice(0, 12));
console.log("events:", evs.join(" | "));
console.log("pressed after move:", await chip.getAttribute("aria-pressed"));
console.log("caption:", (await map.locator("p[aria-live]").textContent()).trim());
await b.close();
