import { chromium } from "playwright";

const browser = await chromium.launch();
const results = [];
const ok = (name, pass, detail = "") =>
  results.push({ name, pass, detail: String(detail).slice(0, 150) });

async function noHOverflow(page, label) {
  const r = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
  }));
  ok(`no-h-overflow:${label}`, r.sw <= r.iw + 1, `scrollW=${r.sw} innerW=${r.iw}`);
}

// ============ DESKTOP JOURNEY ============
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));

  await page.goto("http://localhost:3000/reflection?demo=1", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2200);
  await noHOverflow(page, "entrance");
  ok("demo-toggle", await page.getByRole("button", { name: /Guided demo/ }).getAttribute("aria-pressed") === "true");

  await page.getByRole("button", { name: /Begin a reflection/ }).click();
  await page.getByText("Choose something you").waitFor();
  await page.waitForTimeout(1400);
  await noHOverflow(page, "room01");
  ok("room01-prefill", await page.getByText("prefilled for the demo").isVisible());
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.getByText("WHERE DO YOU", { exact: false }).waitFor();
  await page.waitForTimeout(1200);
  ok("position-prefill", (await page.locator("input[type=range]").first().inputValue()) === "72");
  await noHOverflow(page, "position");
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.getByText("How certain are you?").waitFor();
  // walk the 5 cooling questions
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.waitForTimeout(700);
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.getByText("Which value are you protecting most strongly?").waitFor();
  await page.waitForTimeout(600);
  ok("cooling-value", await page.getByText("Freedom", { exact: true }).first().isVisible());
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.waitForTimeout(600);
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.waitForTimeout(600);
  await noHOverflow(page, "cooling");
  await page.getByRole("button", { name: /The pause ends/ }).click();
  await page.getByText("SOCRATIS noticed something.").waitFor();
  await page.waitForTimeout(1400);
  ok("mirror-choice", await page.getByRole("button", { name: /Expectation/ }).getAttribute("aria-pressed") === "true");
  await noHOverflow(page, "mirror");
  await page.getByRole("button", { name: /Examine the assumption/ }).click();
  await page.getByText("This is what your reasoning looks like.").waitFor();
  await page.waitForTimeout(2600);
  await noHOverflow(page, "atlas");
  const blobs = await page.locator("svg[data-atlas] g[aria-label*='influence']").count();
  ok("atlas-6-forms", blobs === 6, `found ${blobs}`);
  ok("atlas-fragments", (await page.locator("svg[data-atlas] g rect").count()) >= 4);
  ok("atlas-assumption-labels", (await page.locator("svg[data-atlas] text").filter({ hasText: "regulation" }).count()) >= 1);
  // keyboard: open a label with Enter
  await page.getByRole("button", { name: /Freedom — influence/ }).focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(700);
  ok("atlas-label-enter", await page.getByText("SOCRATIS observes").isVisible());
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /Enter the fracture/ }).click();
  await page.getByText("Two values are pulling your reasoning").waitFor();
  await page.waitForTimeout(2000);
  await noHOverflow(page, "fracture");
  await page.getByRole("button", { name: /^Freedom$/ }).click();
  await page.getByText("Your position didn't have to change.").waitFor();
  await page.waitForTimeout(2200);
  await noHOverflow(page, "beforeafter");
  await page.getByRole("button", { name: /Write your charter/ }).click();
  await page.getByText("MY EPISTEMIC", { exact: false }).waitFor();
  await page.waitForTimeout(1800);
  await noHOverflow(page, "charter");
  ok("charter-lines", (await page.locator("input[id^=charter-line]").count()) === 4);
  // edit + save charter
  await page.locator("input[id=charter-line-0]").fill("I will distinguish evidence from expectation.");
  await page.getByRole("button", { name: /Save charter/ }).click();
  await page.waitForTimeout(600);
  ok("charter-saved", await page.getByRole("button", { name: /Saved/ }).isVisible());
  await page.getByRole("button", { name: /Enter the circle/ }).click();
  await page.getByRole("heading", { name: "SOCRATIS CIRCLE", exact: true }).waitFor();
  await page.waitForTimeout(2200);
  await noHOverflow(page, "circle");
  ok("circle-shared", await page.getByText("Safety", { exact: true }).first().isVisible());
  await page.getByText("The SOCRATIS Circle Kit").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  ok("kit-6-cards", (await page.getByText(/card$/, { exact: false }).count()) >= 6);
  await noHOverflow(page, "kit");
  await page.getByRole("button", { name: /Leave the museum/ }).click();
  await page.getByText("YOU STILL HAVE", { exact: false }).waitFor();
  await page.waitForTimeout(2000);
  await noHOverflow(page, "final");
  ok("final-tagline", await page.getByText("Don't outsource your judgment.").isVisible());
  ok("journey-errors", errs.length === 0, errs.slice(0, 3).join(" | "));
  await page.close();
}

// ============ MOBILE ============
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2200);
  await noHOverflow(page, "landing-mobile");
  await page.getByRole("link", { name: /Begin a reflection/ }).first().click();
  await page.waitForTimeout(1600);
  await noHOverflow(page, "entrance-mobile");
  await page.getByRole("button", { name: /Begin a reflection/ }).click();
  await page.getByText("Choose something you").waitFor();
  await page.waitForTimeout(1000);
  await noHOverflow(page, "room01-mobile");
  await page.getByText("Should governments regulate").click();
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.waitForTimeout(1000);
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.getByText("How certain are you?").waitFor();
  await page.waitForTimeout(1200);
  await noHOverflow(page, "cooling-mobile");
  ok("mobile-errors", errs.length === 0, errs.join("; "));
  await page.close();
}

// ============ REDUCED MOTION ============
{
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  await page.goto("http://localhost:3000/reflection", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1600);
  ok("reduced-loads", await page.getByRole("button", { name: /Begin a reflection/ }).isVisible());
  const anim = await page.evaluate(() => {
    const el = document.querySelector(".rothko-field");
    return el ? getComputedStyle(el).animationDuration : "none";
  });
  ok("reduced-css", ["0.001ms", "1e-06s", "0s", "0.000001s"].includes(anim), anim);
  await page.close();
}

// ============ CONTRAST PROBES ============
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/reflection?demo=1", { waitUntil: "domcontentloaded" });
  const contrast = await page.evaluate(() => {
    const lum = (rgb) => {
      const f = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
    };
    const ratio = (a, b) => {
      const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
      return ((l1 + 0.05) / (l2 + 0.05)).toFixed(2);
    };
    const parse = (s) => s.match(/\d+/g).slice(0, 3).map(Number);
    const body = getComputedStyle(document.body);
    const bg = parse(body.backgroundColor);
    return {
      bodyBg: body.backgroundColor,
      inkRatio: ratio(parse(body.color), bg),
    };
  });
  ok("dark-contrast", parseFloat(contrast.inkRatio) > 10, JSON.stringify(contrast));
  await page.close();
}

// light room contrast
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/reflection?demo=1", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500); // hydration + entrance settle
  await page.getByRole("button", { name: /Begin a reflection/ }).click();
  await page.getByText("Choose something you").waitFor();
  await page.waitForTimeout(2000);
  const light = await page.evaluate(() => {
    const lum = (rgb) => {
      const f = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
    };
    const ratio = (a, b) => {
      const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
      return ((l1 + 0.05) / (l2 + 0.05)).toFixed(2);
    };
    const parse = (s) => s.match(/\d+/g).slice(0, 3).map(Number);
    const room = document.querySelector(".room-light");
    const cs = room ? getComputedStyle(room) : null;
    const h1 = room ? getComputedStyle(room.querySelector("h1")) : null;
    const galleryVar = cs
      ? cs.getPropertyValue("--gallery").trim().split(/\s+/).map(Number)
      : null;
    return {
      lightRoom: !!room,
      galleryVar,
      inkOnIvory: h1 && galleryVar ? ratio(parse(h1.color), galleryVar) : "n/a",
    };
  });
  ok("light-room-active", light.lightRoom && light.galleryVar?.[0] === 243, JSON.stringify(light));
  ok("light-contrast", typeof light.inkOnIvory === "string" && parseFloat(light.inkOnIvory) > 9, JSON.stringify(light));
  await page.close();
}

console.log("\n===== MUSEUM QA =====");
let fails = 0;
for (const r of results) {
  console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}${r.pass ? "" : "  -> " + r.detail}`);
  if (!r.pass) fails++;
}
console.log(`\n${results.length - fails}/${results.length} passed`);
await browser.close();
process.exit(fails ? 1 : 0);
