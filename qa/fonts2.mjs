import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const reqs = [];
p.on("request", (r) => r.url().includes("woff2") && reqs.push(r.url().split("/").pop()));
await p.goto("http://localhost:3000/reflection", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(3500);
const info = await p.evaluate(async () => {
  await document.fonts.ready;
  return [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`).filter((s) => /cormorant|inter|caveat/i.test(s)).slice(0, 12);
});
console.log(info.join("\n"));
console.log("woff2 requests:", reqs.length);
await b.close();
