import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(7000);
const r = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa"]).analyze();
const cc = r.violations.find((v) => v.id === "color-contrast");
for (const n of cc?.nodes.slice(0, 12) ?? []) {
  const sum = (n.failureSummary || "").split("\n").find((l) => l.includes("contrast")) || "";
  console.log(n.html.slice(0, 80).replace(/\s+/g, " "));
  console.log("   ", sum.slice(0, 150));
}
await b.close();
