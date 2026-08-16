import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(2500);
const dump = await p.evaluate(() => {
  const fig = document.querySelector("figure");
  const out = [];
  fig.querySelectorAll("div").forEach((el) => {
    const bg = el.style.background || "";
    if (bg) out.push(bg.slice(0, 90));
  });
  return out;
});
console.log(dump.join("\n"));
await b.close();
