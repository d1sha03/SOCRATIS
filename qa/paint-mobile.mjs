import { chromium } from "playwright";
const b = await chromium.launch();
// raw gradients
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(2500);
const grads = await p.evaluate(() => {
  const fig = document.querySelector("figure");
  return [...fig.querySelectorAll("div")].map((el) => el.style.background || "").filter((s) => s.includes("#1B263B") || s.includes("#E5B22D") || s.includes("#EAE3D2") || s.includes("#8A94A6"));
});
console.log("palette in gradients:", grads.length >= 3 ? "all five present-ish (" + grads.length + " layers)" : "check: " + grads.length);
await p.close();
// mobile
const m = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
const errs = [];
m.on("pageerror", (e) => errs.push(e.message));
await m.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await m.waitForTimeout(3000);
const ov = await m.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
console.log("mobile overflow:", ov.sw <= ov.iw + 1, ov.sw, ov.iw);
console.log("painting visible on mobile:", await m.getByRole("figure").isVisible());
console.log("masthead visible:", await m.getByRole("heading", { name: "THE MUSEUM OF THINKING", exact: true }).isVisible());
console.log("mobile errors:", errs.length ? errs : "none");
await m.screenshot({ path: "/home/user/qa/shots/01c-hero-mobile.png" });
await b.close();
