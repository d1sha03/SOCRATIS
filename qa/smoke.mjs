import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
page.on("console", (m) => m.type() === "error" && errs.push(m.text().slice(0, 260)));
page.on("pageerror", (e) => errs.push("PAGEERR: " + e.message.slice(0, 260)));

await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(3500);
console.log("landing h1:", await page.locator("h1").first().textContent());
await page.getByRole("link", { name: /Begin a reflection/ }).first().click();
await page.waitForTimeout(2500);
console.log("entrance h1:", (await page.locator("h1").first().textContent() ?? "").slice(0, 60));

// demo mode journey
await page.goto("http://localhost:3000/reflection?demo=1", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2000);
await page.getByRole("button", { name: /Begin a reflection/ }).click();
await page.waitForTimeout(1500);
console.log("room01:", (await page.locator("h1").first().textContent() ?? "").slice(0, 70));
console.log("continue enabled:", await page.getByRole("button", { name: /Continue/ }).isEnabled());

await page.getByRole("button", { name: /Continue/ }).click();
await page.waitForTimeout(1500);
console.log("position h1:", (await page.locator("h1").first().textContent() ?? "").replace(/\n/g, " ").slice(0, 40));
await page.getByRole("button", { name: /Continue/ }).click();
await page.waitForTimeout(1800);
console.log("cooling q1:", (await page.locator("h2").first().textContent() ?? "").slice(0, 50));

console.log("\nERRORS:", errs.length ? errs : "none");
await browser.close();
