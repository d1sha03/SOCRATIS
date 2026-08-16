import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const msgs = [];
page.on("console", (m) => {
  if (m.type() === "error") msgs.push(m.text());
});
await page.goto("http://localhost:3000/reflection", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Begin reflection" }).click();
await page.getByText("Governments should regulate social media.").click();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Before we examine the argument").waitFor();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Your reasoning, as a landscape").waitFor();
await page.waitForTimeout(3000);
const uniq = [...new Set(msgs)];
console.log("unique errors:", uniq.length);
uniq.slice(0, 5).forEach((m) => console.log(">>>", m.slice(0, 300), "\n"));
await browser.close();
