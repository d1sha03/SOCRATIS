import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(3500);
const colors = await p.evaluate(() => {
  const fig = document.querySelector("figure");
  const fields = fig ? [...fig.querySelectorAll("div[style*='background']")] : [];
  return fields.slice(0, 8).map((el) => {
    const cs = getComputedStyle(el);
    const bg = cs.backgroundImage.includes("gradient") ? "gradient" : cs.backgroundColor;
    return bg;
  });
});
console.log("painting layers:", colors.join(" | "));
// newspaper ink contrast
const c = await p.evaluate(() => {
  const sheet = [...document.querySelectorAll("article")].find((a) => a.textContent.includes("MUSEUM OF THINKING"));
  const h1 = sheet.querySelector("h1");
  const cs = getComputedStyle(sheet);
  const ink = getComputedStyle(h1).color;
  return { sheet: cs.backgroundColor, ink };
});
console.log("newspaper:", JSON.stringify(c));
await b.close();
