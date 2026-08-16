import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
let fails = 0;

async function scan(label) {
  await page.waitForTimeout(4400);
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  const bad = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  console.log(`[${label}] ${bad.length} serious/critical ${bad.length ? "-> " + bad.map(v=>v.id).join(",") : ""}`);
  if (bad.length) fails++;
}

await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await scan("landing-hero");
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await scan("landing-footer");

await page.goto("http://localhost:3000/reflection", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Begin reflection" }).click();
await scan("arrival");
await page.getByText("Governments should regulate social media.").click();
await page.getByRole("button", { name: /Continue/ }).click();
await scan("topic-selected");
await page.getByText("Before we examine the argument").waitFor();
await page.getByRole("button", { name: /Continue/ }).click();
await scan("cooling");
await page.getByText("Your reasoning, as a landscape").waitFor();
await scan("atlas");
await page.getByRole("button", { name: /View the layers/ }).click();
await page.getByText("What is carrying your reasoning?").waitFor();
await page.getByRole("button", { name: /Evidence/ }).click();
await scan("layers");
await page.getByRole("button", { name: /Continue to the dialogue/ }).click();
await page.getByText("What evidence would genuinely change your mind?").waitFor();
await page.getByLabel("Your answer").fill("A study with contrasting findings.");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Which value are you protecting most strongly?").waitFor();
await scan("dialogue");
await page.getByLabel("Your answer").fill("My family's safety.");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByLabel("Your answer").fill("Yes, from a teacher I respect.");
await page.getByRole("button", { name: /Complete the dialogue/ }).click();
await page.getByRole("button", { name: /See your reflection/ }).click();
await page.getByText("REFLECTION", { exact: true }).waitFor();
await scan("reflection");
await page.getByRole("button", { name: /See the collective reflection/ }).click();
await page.getByText("What happens when we compare").waitFor();
await scan("collective");

console.log(fails === 0 ? "\nALL STAGES CLEAN" : `\n${fails} stages with issues`);
await browser.close();
process.exit(fails ? 1 : 0);
