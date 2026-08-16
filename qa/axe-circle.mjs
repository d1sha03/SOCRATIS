import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
let fails = 0;
async function scan(label, settle = 6000) {
  await p.waitForTimeout(settle);
  const r = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  const bad = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  console.log(`[${label}] ${bad.length ? "ISSUES: " + bad.map((v) => v.id).join(",") : "clean"}`);
  for (const v of bad) console.log("   ", v.id, "->", v.nodes.map((n) => n.html.slice(0, 80)).slice(0, 3).join(" | "));
  if (bad.length) fails++;
}
await p.goto("http://localhost:3000/collective", { waitUntil: "domcontentloaded" });
await scan("circle-top");
await p.getByText("The SOCRATIS Circle Kit").scrollIntoViewIfNeeded();
await scan("circle-kit");
// hover an axis for contrast state
await p.locator("[data-map=disagreement]").scrollIntoViewIfNeeded();
await p.waitForTimeout(800);
const chip = p.locator("[data-map=disagreement] button").first();
const box = await chip.boundingBox();
await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await scan("circle-map-hovered");
console.log(fails ? `\n${fails} issues` : "\nCIRCLE CLEAN");
await b.close();
process.exit(fails ? 1 : 0);
