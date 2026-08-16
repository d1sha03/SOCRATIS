import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
p.on("pageerror", (e) => errs.push("PAGEERR: " + e.message.slice(0, 200)));
p.on("console", (m) => m.type() === "error" && errs.push("CONSOLE: " + m.text().slice(0, 200)));
await p.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(4000);
// newspaper sheet
console.log("masthead:", (await p.getByRole("heading", { name: "THE MUSEUM OF THINKING", exact: true }).textContent()).slice(0, 30));
console.log("headline:", (await p.locator("h1").first().textContent() ?? "").replace(/\s+/g, " ").slice(0, 60));
console.log("drop cap present:", await p.locator("h1 span.float-left").isVisible());
// painting
console.log("painting:", await p.getByRole("figure").count() > 0 ? "present" : "MISSING");
console.log("painting plaque:", await p.getByText("LUMINOUS CONTRAST", { exact: false }).isVisible());
console.log("marginalia:", await p.getByText("look again, slowly").isVisible());
// CTA
const cta = p.getByRole("button", { name: /Begin a reflection/ }).first();
console.log("cta visible:", await cta.isVisible());
// overflow
const ov = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
console.log("no-h-overflow:", ov.sw <= ov.iw + 1, ov.sw, ov.iw);
console.log("errors:", errs.length ? errs : "none");
await p.screenshot({ path: "/home/user/qa/shots/01b-hero-newspaper.png" });
// font check
const fonts = await p.evaluate(async () => {
  await document.fonts.ready;
  return [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family).filter((n) => /playfair/i.test(n)).length;
});
console.log("playfair loaded:", fonts > 0);
await b.close();
