import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const OUT = "/home/user/qa/shots";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});

const errors = [];
page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
page.on("console", (m) => {
  if (m.type() === "error") errors.push("CONSOLE: " + m.text());
});

async function shot(name) {
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log("shot:", name);
}

// ---------------- LANDING ----------------
await page.goto(BASE, { waitUntil: "networkidle" });
await page.getByText("What if AI could help you understand").waitFor();
await sleep(3500);
await shot("01-landing-hero");
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await sleep(2500);
await page.evaluate(() => window.scrollTo(0, 0));
await sleep(400);
// experience section w/ atlas
const exp = page.getByText("Your reasoning, made visible.");
await exp.scrollIntoViewIfNeeded();
await sleep(3000);
await shot("02-landing-experience");
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await sleep(2200);
await shot("03-landing-footer");

// ---------------- REFLECTION: ARRIVAL ----------------
await page.getByRole("link", { name: "Enter the reflection" }).click();
await page.getByRole("button", { name: "Begin reflection" }).waitFor();
await sleep(6000);
await shot("04-arrival");

// ---------------- TOPIC ----------------
await page.getByRole("button", { name: "Begin reflection" }).click();
await page.getByText("What have you been thinking about?").waitFor();
await sleep(1800);
await shot("05-topic");
await page.getByText("Governments should regulate social media.").click();
await sleep(600);
await shot("05b-topic-selected");

// ---------------- COOLING ----------------
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Before we examine the argument").waitFor();
await sleep(1600);
await page.locator("input.certainty").fill("78");
await page
  .getByLabel("What would genuinely change your mind?")
  .fill("Proof that platforms can regulate themselves fairly without government intervention.");
await sleep(900);
await shot("06-cooling");
await page.getByRole("button", { name: /Continue/ }).click();

// ---------------- ATLAS ----------------
await page.getByText("Your reasoning, as a landscape").waitFor();
await sleep(3200);
await shot("07-atlas");
// museum label
await page.getByRole("button", { name: /Security — influence/ }).click();
await sleep(1400);
await shot("08-atlas-label");
await page.keyboard.press("Escape");
await sleep(400);
await page.getByRole("button", { name: /Community — influence/ }).click();
await sleep(1300);
await shot("08b-atlas-label-community");

// ---------------- LAYERS ----------------
await page.getByRole("button", { name: /View the layers/ }).click();
await page.getByText("What is carrying your reasoning?").waitFor();
await sleep(2600);
await shot("09-layers-values");
await page.getByRole("button", { name: /Evidence/ }).click();
await sleep(1600);
await shot("10-layers-evidence");
await page.getByRole("button", { name: /Assumptions/ }).click();
await sleep(1600);
await shot("11-layers-assumptions");

// ---------------- DIALOGUE ----------------
await page.getByRole("button", { name: /Continue to the dialogue/ }).click();
await page.getByText("What evidence would genuinely change your mind?").waitFor();
await sleep(2200);
await shot("12-dialogue-q1");
await page
  .getByLabel("Your answer")
  .fill("A study with contrasting findings about how platforms moderate content.");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Which value are you protecting most strongly?").waitFor();
await sleep(2400);
await shot("13-dialogue-q2");
await page.getByLabel("Your answer").fill("My family's safety, and the safety of children online.");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Would your conclusion change if someone you trusted disagreed?").waitFor();
await sleep(2200);
await page.getByLabel("Your answer").fill("Yes — from a teacher I respect, if they showed me the evidence.");
await page.getByRole("button", { name: /Complete the dialogue/ }).click();
await page.getByText("Your position hasn't been judged.").waitFor();
await sleep(2400);
await shot("14-dialogue-closing");

// ---------------- REFLECTION ----------------
await page.getByRole("button", { name: /See your reflection/ }).click();
await page.getByText("REFLECTION", { exact: true }).waitFor();
await sleep(3600);
await shot("15-reflection");

// ---------------- COLLECTIVE ----------------
await page.getByRole("button", { name: /See the collective reflection/ }).click();
await page.getByText("What happens when we compare").waitFor();
await sleep(3000);
await shot("16-collective-top");
await page.getByText("Forty paths · one topic · many structures").scrollIntoViewIfNeeded();
await sleep(4000);
await shot("17-collective-paths");
const circle = page.getByText("Reflection Circle", { exact: true });
await circle.scrollIntoViewIfNeeded();
await sleep(2000);
await shot("18-collective-circle");

console.log("ERRORS:", errors.length ? errors : "none");
await browser.close();
