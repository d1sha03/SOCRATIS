import { chromium } from "playwright";

/* Guided demo end-to-end: the ~2-minute judge path.
   Asserts the predetermined outcome appears exactly. */

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
page.on("pageerror", (e) => errs.push(e.message));
page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
const results = [];
const ok = (n, p, d = "") => results.push({ n, p, d: String(d).slice(0, 140) });

// demo flag on
await page.goto("http://localhost:3000/reflection?demo=1", { waitUntil: "networkidle" });
ok("toggle-on", await page.getByRole("button", { name: /Guided demo/ }).getAttribute("aria-pressed") === "true");

await page.getByRole("button", { name: "Begin reflection" }).click();
await page.getByText("What have you been thinking about?").waitFor();
await page.waitForTimeout(900);
// recommended topic should be pre-selected (demo)
ok("topic-prefilled", await page.getByText("prefilled for the demo").isVisible());
await page.getByRole("button", { name: /Continue/ }).click();

await page.getByText("Before we examine the argument").waitFor();
await page.waitForTimeout(700);
ok("certainty-prefilled", (await page.locator("input.certainty").inputValue()) === "78");
ok("mind-change-prefilled", (await page.getByLabel("What would genuinely change your mind?").inputValue()).length > 10);
await page.getByRole("button", { name: /Continue/ }).click();

await page.getByText("Your reasoning, as a landscape").waitFor();
await page.waitForTimeout(2200);
await page.getByRole("button", { name: /View the layers/ }).click();
await page.getByText("What is carrying your reasoning?").waitFor();
await page.getByRole("button", { name: /Continue to the dialogue/ }).click();

await page.getByText("What evidence would genuinely change your mind?").waitFor();
await page.waitForTimeout(900);
ok("q1-prefilled", (await page.getByLabel("Your answer").inputValue()).length > 10);
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Which value are you protecting most strongly?").waitFor();
ok("q2-prefilled", (await page.getByLabel("Your answer").inputValue()).length > 10);
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Would your conclusion change if someone you trusted disagreed?").waitFor();
ok("q3-prefilled", (await page.getByLabel("Your answer").inputValue()).length > 10);
await page.getByRole("button", { name: /Complete the dialogue/ }).click();
await page.getByText("Your position hasn't been judged.").waitFor();
await page.getByRole("button", { name: /See your reflection/ }).click();

await page.getByText("REFLECTION", { exact: true }).waitFor();
await page.waitForTimeout(2600);
ok("strongest-community", await page.getByText("COMMUNITY", { exact: true }).isVisible());
ok("confidence-78", await page.getByText("78%", { exact: true }).isVisible());
ok("diversity-62", await page.getByText("62%", { exact: true }).isVisible());
ok("influence-experience", await page.getByText("PERSONAL EXPERIENCE", { exact: true }).isVisible());
ok("assumption", await page.getByText("INSTITUTIONAL TRUST", { exact: true }).isVisible());

await page.getByRole("button", { name: /See the collective reflection/ }).click();
await page.getByText("What happens when we compare").waitFor();
await page.waitForTimeout(2000);
ok("collective-127", await page.getByText("127 students", { exact: false }).isVisible());
ok("demo-errors", errs.length === 0, errs.slice(0, 3).join(" | "));

console.log("===== DEMO MODE =====");
let fails = 0;
for (const r of results) {
  console.log(`${r.p ? "PASS" : "FAIL"}  ${r.n}${r.p ? "" : "  -> " + r.d}`);
  if (!r.p) fails++;
}
console.log(`\n${results.length - fails}/${results.length} passed`);
await browser.close();
process.exit(fails ? 1 : 0);
