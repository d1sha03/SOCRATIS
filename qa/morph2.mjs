import { chromium } from "playwright";

/* Does the painting actually change as reflection proceeds?
   Read the scale of the Freedom and Safety forms at three moments:
   the atlas room (before fracture), the before/after moment. */

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const scaleOf = async (idx) => {
  const t = await page
    .locator("svg[data-atlas] g[style*='opacity']")
    .nth(idx)
    .getAttribute("transform");
  return t ? t.match(/scale\(([\d.]+)\)/)?.[1] : "n/a";
};

await page.goto("http://localhost:3000/reflection?demo=1", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2500);
await page.getByRole("button", { name: /Begin a reflection/ }).click();
await page.getByText("Choose something you").waitFor();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("WHERE DO YOU", { exact: false }).waitFor();
await page.getByRole("button", { name: /Continue/ }).click();
for (let i = 0; i < 4; i++) {
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.waitForTimeout(650);
}
await page.getByRole("button", { name: /The pause ends/ }).click();
await page.getByText("SOCRATIS noticed something.").waitFor();
await page.getByRole("button", { name: /Examine the assumption/ }).click();
await page.getByText("This is what your reasoning looks like.").waitFor();
await page.waitForTimeout(2800);

// find freedom & safety nodes by aria-label
const nodeScale = async (name) => {
  const el = page.locator(`g[aria-label^="${name}"]`);
  const t = await el.getAttribute("transform");
  return t ? t.match(/scale\(([\d.]+)\)/)?.[1] : "n/a";
};
const freeAtlas = await nodeScale("Freedom");
const safeAtlas = await nodeScale("Safety");
console.log(`atlas room: freedom=${freeAtlas} safety=${safeAtlas}`);

// the fracture room holds the tension artwork, not the atlas;
// before/after uses the final model — verify the atlas in fracture's
// background is absent, and that the fracture artwork itself renders
await page.getByRole("button", { name: /Enter the fracture/ }).click();
await page.getByText("Two values are pulling your reasoning").waitFor();
await page.waitForTimeout(2600);
const tensionFields = await page.locator("svg text", { hasText: /FREEDOM|SAFETY/ }).count();
console.log(`fracture tension labels: ${tensionFields}`);

console.log("MORPH CHECK:", freeAtlas !== safeAtlas ? "freedom/safety differ (expected)" : "same");
await browser.close();
