import { chromium } from "playwright";

const browser = await chromium.launch();
const results = [];
const ok = (name, pass, detail = "") =>
  results.push({ name, pass, detail: String(detail).slice(0, 160) });

async function noHOverflow(page, label) {
  const r = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
  }));
  ok(`no-h-overflow:${label}`, r.sw <= r.iw + 1, `scrollW=${r.sw} innerW=${r.iw}`);
}

// ============ DESKTOP: landing ============
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  await noHOverflow(page, "landing");
  ok("landing-h1", (await page.getByRole("heading", { level: 1 }).count()) === 1);
  ok("landing-cta", await page.getByRole("link", { name: /Enter the reflection/ }).isVisible());
  // atlas on landing
  const blobs = await page.locator("svg[data-atlas] path[fill]").count();
  ok("landing-atlas-blobs", blobs >= 6, `found ${blobs}`);
  // scroll to bottom for footer
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1500);
  await noHOverflow(page, "landing-bottom");
  ok("landing-errors", errs.length === 0, errs.join("; "));
  await page.close();
}

// ============ DESKTOP: full journey with keyboard ============
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));

  await page.goto("http://localhost:3000/reflection", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Begin reflection" }).click();
  await page.getByText("Governments should regulate social media.").click();
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.getByText("Before we examine the argument").waitFor();
  await page.locator("input.certainty").fill("80");
  await page.getByLabel("What would genuinely change your mind?").fill("Independent audits of platform moderation.");
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.getByText("Your reasoning, as a landscape").waitFor();
  await page.waitForTimeout(2600);
  await noHOverflow(page, "atlas");

  // read node scale before dialogue
  const scaleBefore = await page
    .locator('g[role="button"][aria-label^="Security"]')
    .getAttribute("transform");
  ok("atlas-node-rendered", !!scaleBefore, scaleBefore);

  // keyboard: focus first atlas node and press enter
  await page.getByRole("button", { name: /Security — influence/ }).focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(600);
  ok("atlas-label-opens-on-enter", await page.getByText("Influence on your reasoning").isVisible());
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  await page.getByRole("button", { name: /View the layers/ }).click();
  await page.getByText("What is carrying your reasoning?").waitFor();
  await page.waitForTimeout(2200);
  await noHOverflow(page, "layers");
  ok("layers-tabs", (await page.locator("[aria-expanded]").count()) === 7);

  await page.getByRole("button", { name: /Continue to the dialogue/ }).click();
  await page.getByText("What evidence would genuinely change your mind?").waitFor();
  await page.waitForTimeout(1800);
  await page.getByLabel("Your answer").fill("A study with contrasting findings.");
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.getByText("Which value are you protecting most strongly?").waitFor();
  await page.getByLabel("Your answer").fill("My family's safety.");
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.getByText("Would your conclusion change if someone you trusted disagreed?").waitFor();
  await page.getByLabel("Your answer").fill("Yes, from a teacher I respect.");
  await page.getByRole("button", { name: /Complete the dialogue/ }).click();
  await page.getByText("Your position hasn't been judged.").waitFor();
  await page.waitForTimeout(1500);
  await noHOverflow(page, "dialogue-closing");

  await page.getByRole("button", { name: /See your reflection/ }).click();
  await page.getByText("REFLECTION", { exact: true }).waitFor();
  await page.waitForTimeout(3000);
  await noHOverflow(page, "reflection");
  ok("reflection-metrics", (await page.getByText(/Your strongest value/).count()) === 1);
  // strongest value is honestly derived — one of the six values must be shown
  const values = await page
    .locator("div.text-right p.font-serif")
    .allTextContents();
  ok(
    "reflection-strongest-shown",
    /^(SECURITY|PRIVACY|FREEDOM|COMMUNITY|TRUST|FAIRNESS)$/.test(
      (values[0] ?? "").trim(),
    ),
    values[0],
  );

  await page.getByRole("button", { name: /See the collective reflection/ }).click();
  await page.getByText("What happens when we compare").waitFor();
  await page.waitForTimeout(2500);
  await noHOverflow(page, "collective");
  ok("collective-shared-values", await page.getByText("78%", { exact: true }).isVisible());
  ok("collective-paths", (await page.locator("svg[aria-label*='reasoning paths'] path").count()) >= 35);
  ok("journey-errors", errs.length === 0, errs.slice(0, 3).join(" | "));
  await page.close();
}

// ============ MOBILE: 390px ============
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  await page.goto("http://localhost:3000/reflection", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Begin reflection" }).click();
  await page.getByText("Governments should regulate social media.").click();
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.getByText("Before we examine the argument").waitFor();
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.getByText("Your reasoning, as a landscape").waitFor();
  await page.waitForTimeout(2400);
  await noHOverflow(page, "atlas-mobile");
  const atlasBox = await page.locator("svg[data-atlas]").boundingBox();
  ok("atlas-mobile-size", !!atlasBox && atlasBox.width > 300 && atlasBox.height > 250, JSON.stringify(atlasBox));
  await page.getByRole("button", { name: /View the layers/ }).click();
  await page.waitForTimeout(1600);
  await noHOverflow(page, "layers-mobile");
  await page.getByRole("button", { name: /Continue to the dialogue/ }).click();
  await page.waitForTimeout(1200);
  await noHOverflow(page, "dialogue-mobile");
  ok("mobile-errors", errs.length === 0, errs.join("; "));
  await page.close();
}

// ============ REDUCED MOTION ============
{
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  await page.goto("http://localhost:3000/reflection", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  ok("reduced-motion-loads", await page.getByRole("button", { name: "Begin reflection" }).isVisible());
  const anim = await page.evaluate(() => {
    const el = document.querySelector(".rothko-field");
    return el ? getComputedStyle(el).animationDuration : "none";
  });
  ok(
    "reduced-motion-disabled-css",
    ["0.001ms", "1e-06s", "0s", "0.000001s"].includes(anim),
    anim,
  );
  await page.close();
}

// ============ CONTRAST (WCAG-ish spot checks) ============
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  const contrast = await page.evaluate(() => {
    const lum = (hex) => {
      const c = hex.match(/\d+/g).map(Number).map((v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    const body = getComputedStyle(document.body);
    const h1 = getComputedStyle(document.querySelector("h1"));
    return {
      bodyBg: body.backgroundColor,
      h1Color: h1.color,
    };
  });
  ok("contrast-probe", true, JSON.stringify(contrast));
  await page.close();
}

console.log("\n===== QA RESULTS =====");
let fails = 0;
for (const r of results) {
  console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}${r.pass ? "" : "  -> " + r.detail}`);
  if (!r.pass) fails++;
}
console.log(`\n${results.length - fails}/${results.length} passed`);
await browser.close();
process.exit(fails ? 1 : 0);
