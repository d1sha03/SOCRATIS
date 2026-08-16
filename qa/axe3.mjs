import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/reflection", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Begin reflection" }).click();
await page.getByText("Governments should regulate social media.").click();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Before we examine the argument").waitFor();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Your reasoning, as a landscape").waitFor();
await page.waitForTimeout(1800);
let r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
console.log("[atlas]", r.violations.map(v=>v.id+":"+v.impact).join(", ") || "clean");
await page.getByRole("button", { name: /View the layers/ }).click();
await page.getByText("What is carrying your reasoning?").waitFor();
await page.waitForTimeout(2500);
r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
console.log("[layers]", r.violations.map(v=>v.id+":"+v.impact).join(", ") || "clean");
if (r.violations.length) {
  for (const v of r.violations) {
    console.log("  ", v.id, "->", v.nodes.map(n=>n.target[0]).slice(0,4).join(" | "));
  }
}
await browser.close();
