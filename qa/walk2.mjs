import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const OUT = "/home/user/qa/shots";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
page.on("console", (m) => m.type() === "error" && errors.push("CONSOLE: " + m.text().slice(0, 200)));

async function shot(name) {
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log("shot:", name);
}

// ---------------- LANDING ----------------
await page.goto(BASE, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(3500);
await shot("01-landing-hero");
await page.getByRole("heading", { name: /Seven rooms/ }).scrollIntoViewIfNeeded();
await page.waitForTimeout(2500);
await shot("02-landing-museum-map");
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(2000);
await shot("03-landing-footer");

// ---------------- REFLECTION (demo) ----------------
await page.goto(BASE + "/reflection?demo=1", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2500);
await shot("04-entrance");
await page.getByRole("button", { name: /Begin a reflection/ }).click();
await page.getByText("Choose something you").waitFor();
await page.waitForTimeout(1600);
await shot("05-room01-question");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("WHERE DO YOU", { exact: false }).waitFor();
await page.waitForTimeout(1800);
await shot("06-room01-position");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("How certain are you?").waitFor();
await page.waitForTimeout(1800);
await shot("07-room02-pause-q1");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("What evidence would genuinely change your mind?").waitFor();
await page.waitForTimeout(1200);
await shot("08-room02-pause-q2");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Which value are you protecting most strongly?").waitFor();
await page.waitForTimeout(1400);
await shot("09-room02-pause-q3");
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("How much of your position comes from personal experience?").waitFor();
await page.waitForTimeout(1200);
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("What is the strongest argument against your position?").waitFor();
await page.waitForTimeout(1200);
await shot("10-room02-pause-q5");
await page.getByRole("button", { name: /The pause ends/ }).click();
await page.getByText("SOCRATIS noticed something.").waitFor();
await page.waitForTimeout(2000);
await shot("11-room03-mirror");
await page.getByRole("button", { name: /Examine the assumption/ }).click();
await page.getByText("This is what your reasoning looks like.").waitFor();
await page.waitForTimeout(3200);
await shot("12-room04-atlas");
await page.getByRole("button", { name: /Freedom — influence/ }).click();
await page.waitForTimeout(1400);
await shot("13-room04-atlas-label");
await page.getByRole("button", { name: /Enter the fracture/ }).click();
await page.getByText("Two values are pulling your reasoning").waitFor();
await page.waitForTimeout(2600);
await shot("14-room05-fracture");
await page.getByRole("button", { name: /Freedom/ }).first().click();
await page.getByText("Your position didn't have to change.").waitFor();
await page.waitForTimeout(2400);
await shot("15-room05-before-after");
await page.getByRole("button", { name: /Write your charter/ }).click();
await page.getByText("MY EPISTEMIC", { exact: false }).waitFor();
await page.waitForTimeout(2200);
await shot("16-room06-charter");
await page.getByRole("button", { name: /Enter the circle/ }).click();
await page.getByRole("heading", { name: "SOCRATIS CIRCLE", exact: true }).waitFor();
await page.waitForTimeout(3000);
await shot("17-room07-circle");
await page.getByText("The SOCRATIS Circle Kit").scrollIntoViewIfNeeded();
await page.waitForTimeout(2500);
await shot("18-room07-kit");
await page.getByRole("button", { name: /Leave the museum/ }).click();
await page.getByText("YOU STILL HAVE", { exact: false }).waitFor();
await page.waitForTimeout(3500);
await shot("19-final");

console.log("ERRORS:", errors.length ? errors : "none");
await browser.close();
