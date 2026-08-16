import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const fontReqs = [];
page.on("request", (r) => {
  if (r.url().includes("woff2")) fontReqs.push(r.url().split("/").pop());
});
page.on("response", (r) => {
  if (r.url().includes("woff2")) console.log("font response:", r.status(), r.url().split("/").pop());
});
await page.goto("http://localhost:3000/reflection", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(4000);
const info = await page.evaluate(async () => {
  await document.fonts.ready;
  const h1 = document.querySelector("h1") || document.querySelector("p.font-serif");
  const cs = h1 ? getComputedStyle(h1).fontFamily : "no el";
  const loaded = [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.style} ${f.status}`);
  return { cs, loaded, count: document.fonts.size };
});
console.log(JSON.stringify(info, null, 1));
console.log("font requests:", [...new Set(fontReqs)]);
await browser.close();
