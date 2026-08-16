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
await page.waitForTimeout(1500);
let r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
const ni = r.violations.find((v) => v.id === "nested-interactive");
console.log("ATLAS nested-interactive targets:", JSON.stringify(ni?.nodes.map(n=>n.target), null, 1));

await page.getByRole("button", { name: /View the layers/ }).click();
await page.getByText("What is carrying your reasoning?").waitFor();
r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
const ac = r.violations.find((v) => v.id === "aria-required-children");
console.log("LAYERS aria-required-children:", JSON.stringify(ac?.nodes.map(n=>n.target), null, 1));
const cc = r.violations.find((v) => v.id === "color-contrast");
console.log("LAYERS color-contrast targets:", JSON.stringify(cc?.nodes.map(n=>({t:n.target, s:n.failureSummary})), null, 1));
await browser.close();
