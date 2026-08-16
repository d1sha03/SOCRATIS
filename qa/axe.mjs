import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const results = [];

async function scan(label) {
  const r = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  const serious = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  results.push({ label, serious: serious.map((v) => `${v.id} (${v.impact}): ${v.help}`), all: r.violations.length });
}

await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
await scan("landing");

await page.goto("http://localhost:3000/reflection", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Begin reflection" }).click();
await page.getByText("Governments should regulate social media.").click();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Before we examine the argument").waitFor();
await scan("cooling");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Your reasoning, as a landscape").waitFor();
await page.waitForTimeout(2000);
await scan("atlas");
await page.getByRole("button", { name: /View the layers/ }).click();
await page.getByText("What is carrying your reasoning?").waitFor();
await scan("layers");
await page.getByRole("button", { name: /Continue to the dialogue/ }).click();
await page.getByText("What evidence would genuinely change your mind?").waitFor();
await scan("dialogue");

for (const r of results) {
  console.log(`\n[${r.label}] total violations: ${r.all}`);
  r.serious.forEach((s) => console.log("  SERIOUS:", s));
  if (!r.serious.length) console.log("  no serious/critical violations");
}
await browser.close();
