/**
 * Visual smoke test — screenshots, console errors, horizontal overflow and
 * document metrics across a viewport matrix.
 *
 * Setup (in a scratch/qa folder next to these scripts):
 *   npm init -y && npm i playwright-core axe-core
 * Run (site must be running):
 *   URL=http://localhost:3000 OUT=./shots node qa-smoke.mjs
 * Env:
 *   VIEWPORTS="1440x900,820x1180,390x844,320x720"
 *   CHROME_PATH=/Applications/Google Chrome.app/Contents/MacOS/Google Chrome
 *   SKIP_INTRO=1   (default) seeds sessionStorage so the intro is skipped
 */
import { chromium } from "playwright-core";
import fs from "node:fs";

const BASE = process.env.URL || "http://localhost:3000";
const OUT = process.env.OUT || "./shots";
const CHROME =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const VIEWPORTS = (process.env.VIEWPORTS || "1440x900,820x1180,390x844,320x720")
  .split(",")
  .map((pair) => pair.split("x").map(Number));
const SKIP_INTRO = process.env.SKIP_INTRO !== "0";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
let failed = false;

for (const [width, height] of VIEWPORTS) {
  const mobile = width < 600;
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push("console: " + m.text().slice(0, 240)));
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));

  if (SKIP_INTRO) {
    await page.addInitScript(() => {
      try {
        sessionStorage.setItem("introSeen", "1"); // keep in sync with the boot script key
      } catch {}
    });
  }

  await page.goto(BASE, { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(2200);

  const tag = `${width}x${height}`;
  await page.screenshot({ path: `${OUT}/smoke-${tag}-top.png` });

  // three more slices through the document (pinned sections may repeat —
  // fine for a smoke check; capture specific selectors for real review)
  const docHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  for (const [i, ratio] of [0.3, 0.62, 0.95].entries()) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(docHeight * ratio));
    await page.waitForTimeout(1300);
    await page.screenshot({ path: `${OUT}/smoke-${tag}-${i + 1}.png` });
  }

  const info = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    scrollHeight: document.documentElement.scrollHeight,
  }));
  const overflow = info.scrollWidth > info.innerWidth;
  console.log(
    `${tag} scroll=${info.scrollWidth}/${info.innerWidth} height=${info.scrollHeight}` +
      (overflow ? "  ⚠ HORIZONTAL OVERFLOW" : "  ok") +
      (errors.length ? `  errors=${errors.length}` : "  errors=0")
  );
  errors.forEach((e) => console.log("   ", e));
  if (overflow || errors.length) failed = true;
  await ctx.close();
}

await browser.close();
process.exit(failed ? 1 : 0);
