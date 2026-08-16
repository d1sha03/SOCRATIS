import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("pageerror", (e) => console.log("PAGEERR:", e.message.slice(0, 200)));
page.on("console", (m) => m.type() === "error" && console.log("CONSOLE:", m.text().slice(0, 200)));
await page.goto("http://localhost:3000/reflection?demo=1", { waitUntil: "domcontentloaded" });
// click immediately, no wait
try {
  await page.getByRole("button", { name: /Begin a reflection/ }).click({ timeout: 20000 });
  await page.getByText("Choose something you").waitFor({ timeout: 20000 });
  console.log("OK: reached room 01");
} catch (e) {
  console.log("FAIL:", e.message.split("\n")[0]);
}
await browser.close();
