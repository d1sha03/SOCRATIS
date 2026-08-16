import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(9000); // hero entrance ~6.6s, give margin
const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
const cc = r.violations.find((v) => v.id === "color-contrast");
console.log("violations:", r.violations.map((v) => v.id).join(", ") || "clean");
if (cc) for (const n of cc.nodes.slice(0, 6)) {
  console.log("TARGET:", JSON.stringify(n.target), "| HTML:", n.html.slice(0, 90));
}
await browser.close();
