import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
async function report(label) {
  await page.waitForTimeout(5000);
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  const cc = r.violations.find((v) => v.id === "color-contrast");
  console.log(`\n== ${label} ==`);
  if (!cc) { console.log("clean"); return; }
  for (const n of cc.nodes.slice(0, 8)) {
    const target = typeof n.target[0] === "string" ? n.target[0] : JSON.stringify(n.target[0]);
    const sum = (n.failureSummary || "").split("\n").find((l) => l.includes("contrast")) || "";
    console.log("  ", target.slice(0, 70), "|", n.html.slice(0, 70).replace(/\n/g, " "));
    console.log("      ", sum.slice(0, 190));
  }
}
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await report("landing-hero");
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await report("landing-footer");
await page.goto("http://localhost:3000/reflection", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Begin reflection" }).click();
await report("arrival");
await page.getByText("Governments should regulate social media.").click();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Before we examine the argument").waitFor();
await page.getByRole("button", { name: /Continue/ }).click();
await report("atlas");
await browser.close();
