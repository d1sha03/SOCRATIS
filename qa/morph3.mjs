import { chromium } from "playwright";

/* THE WOW: two renderings of the same painting, before and after.
   The Freedom form must shrink and Safety must grow — the map changes. */

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await page.goto("http://localhost:3000/reflection?demo=1", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2500);
await page.getByRole("button", { name: /Begin a reflection/ }).click();
await page.getByText("Choose something you").waitFor();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("WHERE DO YOU", { exact: false }).waitFor();
await page.getByRole("button", { name: /Continue/ }).click();
for (let i = 0; i < 4; i++) {
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.waitForTimeout(600);
}
await page.getByRole("button", { name: /The pause ends/ }).click();
await page.getByText("SOCRATIS noticed something.").waitFor();
await page.getByRole("button", { name: /Examine the assumption/ }).click();
await page.getByText("This is what your reasoning looks like.").waitFor();
await page.getByRole("button", { name: /Enter the fracture/ }).click();
await page.getByText("Two values are pulling your reasoning").waitFor();
await page.getByRole("button", { name: /^Freedom$/ }).click();
await page.getByText("Your position didn't have to change.").waitFor();
await page.waitForTimeout(3500);

// two atlas canvases: first = before, second = after
const canvases = page.locator("svg[data-atlas]");
const count = await canvases.count();
console.log("atlas canvases in before/after:", count);

// node order in the atlas = CONCEPTS order: freedom(0), safety(1), privacy(2), fairness(3), innovation(4), community(5)
const canvasScales = async (canvasIdx) => {
  return await canvases.nth(canvasIdx).evaluate((svg) => {
    const out = [];
    svg.querySelectorAll("g[style*='opacity']").forEach((g) => {
      const t = g.getAttribute("transform") || "";
      const m = t.match(/scale\(([\d.]+)\)/);
      if (m) out.push(parseFloat(m[1]));
    });
    return out;
  });
};

const before = await canvasScales(0);
const after = await canvasScales(1);
const beforeFree = before[0];
const beforeSafe = before[1];
const afterFree = after[0];
const afterSafe = after[1];






console.log(`BEFORE: freedom=${beforeFree.toFixed(3)} safety=${beforeSafe.toFixed(3)}`);
console.log(`AFTER : freedom=${afterFree.toFixed(3)} safety=${afterSafe.toFixed(3)}`);

const freedomShrank = afterFree < beforeFree - 0.01;
const safetyGrew = afterSafe > beforeSafe + 0.005;
console.log("THE MAP CHANGED:", freedomShrank && safetyGrew ? "YES ✓" : "NO ✗");

// also check the kintsugi seam opacity differs (tension eased)
const seamOpBefore = await canvases.nth(0).locator("path[stroke='#D4AF37']").evaluate((el) => el.style.opacity);
const seamOpAfter = await canvases.nth(1).locator("path[stroke='#D4AF37']").evaluate((el) => el.style.opacity);
console.log(`seam opacity: before=${seamOpBefore} after=${seamOpAfter}`);
console.log("SEAM NARROWED:", parseFloat(seamOpBefore) > parseFloat(seamOpAfter) ? "YES ✓" : "check");

await browser.close();
