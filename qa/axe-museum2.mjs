import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
let fails = 0;
async function scan(label, settle = 7000) {
  await p.waitForTimeout(settle);
  const r = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  const bad = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  console.log(`[${label}] ${bad.length ? "ISSUES: " + bad.map((v) => v.id).join(",") : "clean"}`);
  if (bad.length) {
    for (const v of bad) console.log("   ", v.id, "->", v.nodes.map((n) => n.html.slice(0, 80)).slice(0, 3).join(" | "));
    fails++;
  }
}
await p.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await scan("hero");
await p.getByRole("heading", { name: /Seven rooms/ }).scrollIntoViewIfNeeded();
await scan("museum-hall");
await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await scan("footer");
console.log(fails ? `\n${fails} issues` : "\nALL CLEAN");
await b.close();
process.exit(fails ? 1 : 0);
