import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
let fails = 0;
async function scan(label, settle = 7000) {
  await page.waitForTimeout(settle);
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  const bad = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  console.log(`[${label}] ${bad.length ? "ISSUES: " + bad.map((v) => v.id).join(",") : "clean"}`);
  if (bad.length) fails++;
}
await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await scan("hero");
await page.getByText(/Seven rooms/).scrollIntoViewIfNeeded();
await scan("museum-map");
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await scan("footer");
console.log(fails ? `\n${fails} issues` : "\nLANDING CLEAN");
await browser.close();
process.exit(fails ? 1 : 0);
