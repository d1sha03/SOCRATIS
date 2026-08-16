import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
page.on("pageerror", (e) => console.log("PAGEERR:", e.message.slice(0, 150)));
page.on("console", (m) => m.type() === "error" && console.log("CONSOLE:", m.text().slice(0, 150)));
await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2000);
await page.getByRole("link", { name: /Begin a reflection/ }).first().click();
await page.waitForTimeout(2500);
console.log("URL:", page.url());
const txt = await page.evaluate(() => document.body.innerText.slice(0, 200));
console.log("entrance text:", txt.replace(/\n/g, " | ").slice(0, 200));
const btn = page.getByRole("button", { name: /Begin a reflection/ });
console.log("button count:", await btn.count());
if (await btn.count()) {
  await btn.first().click();
  await page.waitForTimeout(3000);
  const txt2 = await page.evaluate(() => document.body.innerText.slice(0, 200));
  console.log("after click:", txt2.replace(/\n/g, " | ").slice(0, 200));
  console.log("URL2:", page.url());
}
await browser.close();
