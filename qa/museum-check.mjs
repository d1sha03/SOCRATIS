import { chromium } from "playwright";

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
p.on("pageerror", (e) => errs.push("PAGEERR: " + e.message.slice(0, 160)));
p.on("console", (m) => m.type() === "error" && errs.push("CONSOLE: " + m.text().slice(0, 160)));

await p.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(3500);

// scroll to museum
await p.getByRole("heading", { name: /Seven rooms/ }).scrollIntoViewIfNeeded();
await p.waitForTimeout(2500);

// section checks
const sec = p.locator("section#museum");
console.log("museum section bg:", await sec.evaluate((el) => getComputedStyle(el).backgroundColor));

// count room cards (links inside #museum with aria-label starting "Room")
const cards = sec.locator("a[aria-label^='Room']");
console.log("room cards:", await cards.count());
const portal = sec.locator("a[aria-label^='Enter the museum']");
console.log("portal:", await portal.count());

// live badges
const badges = sec.locator("span[class*='rounded-full']");
console.log("live badges:", await badges.count());

// unique cover gradients: count distinct bg gradients on covers
const covers = await sec.evaluate(() => {
  const secEl = document.querySelector("section#museum");
  const imgs = secEl.querySelectorAll("div[style*='background']");
  const grads = new Set();
  imgs.forEach((d) => {
    const bg = d.getAttribute("style") || "";
    if (bg.includes("gradient")) grads.add(bg.split("#")[1]?.slice(0, 6) || "?");
  });
  return [...grads];
});
console.log("distinct gradient color-tokens:", covers.length, covers.join(","));

// hover: card lifts
const firstCard = cards.first();
const before = await firstCard.evaluate((el) => getComputedStyle(el.parentElement).transform);
await firstCard.hover();
await p.waitForTimeout(800);
const after = await firstCard.evaluate((el) => getComputedStyle(el.parentElement).transform);
console.log("card lift on hover:", before !== after ? "YES" : "check", before, "->", after);

// overflow
const ov = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
console.log("no-h-overflow:", ov.sw <= ov.iw + 1, ov.sw, ov.iw);

// live pulse present
console.log("live-ping elements:", await sec.locator(".live-ping").count());
console.log("eq bars before toggle:", await p.locator(".eq-bar").count());

// ambience toggle shows equalizer when on
const amb = p.getByRole("button", { name: /ambience/i });
await amb.click();
await p.waitForTimeout(700);
console.log("eq bars when on:", await p.locator(".eq-bar").count());
console.log("label when on:", await amb.textContent());

// screenshots
await p.screenshot({ path: "/home/user/qa/shots/02b-museum-hall.png" });
await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await p.waitForTimeout(1500);
await p.screenshot({ path: "/home/user/qa/shots/02c-museum-hall-bottom.png" });

console.log("errors:", errs.length ? errs : "none");
await b.close();
