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
await page.waitForTimeout(2200);
const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
const cc = r.violations.find((v) => v.id === "color-contrast");
for (const n of cc?.nodes ?? []) {
  console.log("TARGET:", JSON.stringify(n.target));
  console.log("HTML:", n.html.slice(0, 140));
  console.log("FAIL:", (n.failureSummary || "").split("\n").find((l) => l.includes("contrast"))?.slice(0, 200));
  console.log("---");
}
await browser.close();
