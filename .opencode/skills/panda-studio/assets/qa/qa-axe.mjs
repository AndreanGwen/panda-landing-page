/**
 * Accessibility audit with axe-core on a running site.
 *
 * Setup (same folder as this script):
 *   npm i playwright-core axe-core
 * Run:
 *   URL=http://localhost:3000 node qa-axe.mjs
 *   URL=http://localhost:3000/budget/ node qa-axe.mjs
 */
import { chromium } from "playwright-core";
import { createRequire } from "node:module";
import fs from "node:fs";

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const BASE = process.env.URL || "http://localhost:3000";
const CHROME =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(BASE, { waitUntil: "networkidle", timeout: 90000 });
await page.waitForTimeout(2000);
await page.evaluate(axeSource);

const result = await page.evaluate(() =>
  window.axe.run(document, {
    runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"],
  })
);

console.log(`axe violations: ${result.violations.length}`);
for (const v of result.violations) {
  console.log(`- [${v.impact}] ${v.id} — ${v.nodes.length} node(s)`);
  for (const node of v.nodes.slice(0, 3)) {
    console.log("   target:", node.target.join(" "));
    console.log("   fix:", (node.failureSummary || "").replace(/\n/g, " ").slice(0, 220));
  }
}
if (result.incomplete.length) {
  console.log("needs manual review:", result.incomplete.map((i) => i.id).join(", "));
}
await browser.close();
process.exit(result.violations.length ? 1 : 0);
