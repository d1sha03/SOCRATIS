import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage();
p.on("console", (m) => console.log("CONSOLE", m.type(), m.text().slice(0,120)));
await p.goto("file:///tmp/path-test.html");
await p.waitForTimeout(500);
await b.close();
