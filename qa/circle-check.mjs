import { chromium } from "playwright";

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
p.on("pageerror", (e) => errs.push("PAGEERR: " + e.message.slice(0, 160)));
p.on("console", (m) => m.type() === "error" && errs.push("CONSOLE: " + m.text().slice(0, 160)));

await p.goto("http://localhost:3000/collective", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(3000);

// room theme + wall
const light = await p.evaluate(() => {
  const sec = document.querySelector("section#circle-room");
  const wall = sec.querySelector("div[style*='linear-gradient']");
  return {
    light: sec.classList.contains("room-light"),
    wall: (wall?.getAttribute("style") || "").slice(0, 55),
  };
});
console.log("room-light:", light.light, "| wall:", light.wall);

// live badge + counter
console.log("live badge:", await p.getByText(/Live installation · code/i).isVisible());
console.log("counter:", await p.getByText(/thinkers currently in room/i).isVisible());
console.log("h1:", (await p.locator("h1").first().textContent()).trim());

// cover block
console.log("cover:", await p.getByText("Convergence of perspectives", { exact: false }).isVisible());
console.log("cover topic:", await p.getByText(/Should governments regulate generative AI more strictly\?/).isVisible());

// pedestals
console.log("pedestal Safety:", await p.getByText("Safety", { exact: true }).first().isVisible());
console.log("pedestal Freedom:", await p.getByText("Freedom", { exact: true }).first().isVisible());
console.log("pedestal Fairness:", await p.getByText("Fairness", { exact: true }).first().isVisible());

// disagreement map
const map = p.locator("[data-map=disagreement]");
console.log("map present:", await map.count() > 0);
const paths = await map.locator("svg path").count();
console.log("map paths:", paths);
const chips = map.locator("button");
console.log("axis chips:", await chips.count());

// hover an axis → gold lines appear + caption changes
await map.scrollIntoViewIfNeeded();
await p.waitForTimeout(600);
const chip0 = chips.nth(0);
const cb = await chip0.boundingBox();
await p.mouse.move(cb.x + cb.width / 2, cb.y + cb.height / 2);
await p.waitForTimeout(1200);
const goldCount = await map.locator("path[stroke='#C99A2E']").count();
const caption = await map.locator("p[aria-live]").textContent();
console.log("gold lines on hover:", goldCount, "| caption:", caption.trim());
await p.mouse.move(5, 5);
await p.waitForTimeout(500);

// kit cards
const kit = await p.getByText(/The SOCRATIS Circle Kit/).isVisible();
console.log("kit section:", kit);
const stamps = await p.locator("span[class*='rounded-full'] span.font-newspaper").count();
console.log("numbered stamps:", stamps);
const kitCards = await p.getByText(/card$/, { exact: false }).count();
console.log("kit cards:", kitCards);

// overflow
const ov = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
console.log("no-h-overflow:", ov.sw <= ov.iw + 1, ov.sw, ov.iw);

await p.screenshot({ path: "/home/user/qa/shots/20-circle-white.png" });
await p.getByText("The SOCRATIS Circle Kit").scrollIntoViewIfNeeded();
await p.waitForTimeout(1200);
await p.screenshot({ path: "/home/user/qa/shots/21-circle-kit.png" });

console.log("errors:", errs.length ? errs : "none");
await b.close();
