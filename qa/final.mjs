import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const out = [];

// ---- fonts actually load ----
await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(1500);
const fonts = await page.evaluate(() =>
  document.fonts
    ? [...document.fonts].map((f) => `${f.family}:${f.weight}:${f.status}`).filter((s) => /Cormorant|Inter/.test(s))
    : [],
);
out.push(`fonts: ${JSON.stringify(fonts.slice(0, 8))}`);

// ---- contrast ratios (WCAG 2.1) ----
const contrast = await page.evaluate(() => {
  const lum = (r, g, b) => {
    const f = (v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => {
    const [l1, l2] = [lum(...a), lum(...b)].sort((x, y) => y - x);
    return ((l1 + 0.05) / (l2 + 0.05)).toFixed(2);
  };
  const hex = (h) => [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ];
  const paper = hex("#F2EDE1");
  const pale = hex("#F7F3EA");
  return {
    ink_on_paper: ratio(hex("#2C2A25"), paper),
    soft_on_paper: ratio(hex("#4A463D"), paper),
    faint_on_paper: ratio(hex("#8A8374"), paper),
    soft_on_pale: ratio(hex("#4A463D"), pale),
    ink_on_pale: ratio(hex("#2C2A25"), pale),
    white_on_ink: ratio([247, 243, 234], hex("#2C2A25")),
  };
});
out.push(`contrast: ${JSON.stringify(contrast)}`);

// ---- atlas morphs after dialogue ----
await page.goto("http://localhost:3000/reflection", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
await page.getByRole("button", { name: "Begin reflection" }).click();
await page.getByText("Governments should regulate social media.", { exact: false }).waitFor();
await page.getByText("Governments should regulate social media.", { exact: false }).click();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Before we examine the argument").waitFor();
await page.getByRole("button", { name: /Continue/ }).click();
await page.getByText("Your reasoning, as a landscape").waitFor();
await page.waitForTimeout(2500);
// node groups carry an inline opacity style set by the drift loop
const scaleOf = async (idx) => {
  const t = await page
    .locator("svg[data-atlas] g[style*='opacity']")
    .nth(idx)
    .getAttribute("transform");
  return t ? t.match(/scale\(([\d.]+)\)/)?.[1] : "n/a";
};
const secBefore = await scaleOf(0); // security
const priBefore = await scaleOf(1); // privacy
out.push(`scale before dialogue: security=${secBefore} privacy=${priBefore}`);

await page.getByRole("button", { name: /View the layers/ }).click();
await page.getByRole("button", { name: /Continue to the dialogue/ }).click();
await page.getByText("What evidence would genuinely change your mind?").waitFor();
await page.getByLabel("Your answer").fill("A study with contrasting findings about moderation.");
await page.getByRole("button", { name: /Continue/ }).click();
await page.waitForTimeout(2200);
const secMid = await scaleOf(0);
const priMid = await scaleOf(1);
out.push(`scale after q1: security=${secMid} privacy=${priMid}`);

await page.getByLabel("Your answer").fill("My family's safety and children online.");
await page.getByRole("button", { name: /Continue/ }).click();
await page.waitForTimeout(2200);
await page.getByLabel("Your answer").fill("Yes, from a teacher I respect.");
await page.getByRole("button", { name: /Complete the dialogue/ }).click();
await page.getByRole("button", { name: /See your reflection/ }).click();
await page.getByText("REFLECTION", { exact: true }).waitFor();
await page.waitForTimeout(2500);
const secAfter = await scaleOf(0);
const priAfter = await scaleOf(1);
out.push(`scale at reflection: security=${secAfter} privacy=${priAfter}`);

const morphed =
  secBefore !== secAfter || priBefore !== priAfter;
out.push(`ATLAS MORPHED: ${morphed ? "YES" : "NO"}`);

console.log(out.join("\n"));
await browser.close();
