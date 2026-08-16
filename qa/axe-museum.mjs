import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
let fails = 0;

async function scan(label, settleMs = 6000) {
  await page.waitForTimeout(settleMs);
  const r = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  const bad = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  console.log(
    `[${label}] ${bad.length ? "ISSUES: " + bad.map((v) => v.id + "(" + v.impact + ")").join(",") : "clean"}`,
  );
  for (const v of bad) {
    console.log("   ", v.id, "->", v.nodes.map((n) => n.html.slice(0, 70)).slice(0, 2).join(" | "));
  }
  if (bad.length) fails++;
}

await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await scan("landing-hero");
await page.getByText("Seven rooms.").scrollIntoViewIfNeeded();
await scan("landing-museum");
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await scan("landing-footer");

await page.goto("http://localhost:3000/reflection?demo=1", { waitUntil: "domcontentloaded" });
await scan("entrance");
await page.getByRole("button", { name: /Begin a reflection/ }).click();
await page.getByText("Choose something you").waitFor();
await scan("room01-question");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("WHERE DO YOU", { exact: false }).waitFor();
await scan("room01-position");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("How certain are you?").waitFor();
await scan("room02-pause");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByRole("button", { name: /The pause ends/ }).click();
await page.getByText("SOCRATIS noticed something.").waitFor();
await scan("room03-mirror");
await page.getByRole("button", { name: /Examine the assumption/ }).click();
await page.getByText("This is what your reasoning looks like.").waitFor();
await scan("room04-atlas");
await page.getByRole("button", { name: /Enter the fracture/ }).click();
await page.getByText("Two values are pulling your reasoning").waitFor();
await scan("room05-fracture");
await page.getByRole("button", { name: /^Freedom$/ }).click();
await page.getByText("Your position didn't have to change.").waitFor();
await scan("room05-beforeafter");
await page.getByRole("button", { name: /Write your charter/ }).click();
await page.getByText("MY EPISTEMIC", { exact: false }).waitFor();
await scan("room06-charter");
await page.getByRole("button", { name: /Enter the circle/ }).click();
await page.getByRole("heading", { name: "SOCRATIS CIRCLE", exact: true }).waitFor();
await scan("room07-circle");
await page.getByText("The SOCRATIS Circle Kit").scrollIntoViewIfNeeded();
await scan("room07-kit");
await page.getByRole("button", { name: /Leave the museum/ }).click();
await page.getByText("YOU STILL HAVE", { exact: false }).waitFor();
await scan("final");

console.log(fails ? `\n${fails} stages with issues` : "\nALL ROOMS CLEAN AT REST");
await browser.close();
process.exit(fails ? 1 : 0);
