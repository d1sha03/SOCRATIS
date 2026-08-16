import { chromium } from "playwright";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/reflection", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Begin reflection" }).click();
await page.getByText("Governments should regulate social media.").click();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Before we examine the argument").waitFor();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Your reasoning, as a landscape").waitFor();
await page.waitForTimeout(4000); // let everything settle
const colors = await page.evaluate(() => {
  const caption = document.querySelector(".tracking-\\[0\\.24em\\]");
  const btnSpan = [...document.querySelectorAll("button")].find((b) => b.textContent.includes("View the layers"))?.querySelector("span");
  const rule = [...document.styleSheets].map((s) => [...s.cssRules]).flat().find((r) => r.selectorText?.includes("ink-faint"));
  return {
    captionColor: caption ? getComputedStyle(caption).color : "n/a",
    btnColor: btnSpan ? getComputedStyle(btnSpan).color : "n/a",
    cssVar: getComputedStyle(document.documentElement).getPropertyValue("--ink-faint"),
    sampleRule: rule ? rule.style.cssText : "no rule",
  };
});
console.log(JSON.stringify(colors, null, 1));
await browser.close();
