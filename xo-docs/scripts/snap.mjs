// Captures a live page signed out at 2x after scrolling to a point (CSS px), optionally
// clicking, in the light or dark colour scheme: what capture.mjs (no scroll or click) and
// shoot.mjs (no dark scheme) cannot do together. Used for this film's four captures.
//
//   node scripts/snap.mjs <out@2x.png> <url> <scrollY> [--dark] [--steps '<json>']
//
// Steps: {"wait": ms}, {"click": "selector"} or {"click": [x, y]}, {"type": "text"},
// {"key": "Enter"}, {"move": [x, y]}. It walks down the page first so lazy images load.
// Any request to /api/chat (the site's Ask AI) is logged as a warning.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
const FILM = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const puppeteer = (await import(pathToFileURL(createRequire(path.join(FILM, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(FILM, "scripts/chrome.mjs"));
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args.splice(i, 2)[1] : d; };
const flag = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? (args.splice(i, 1), true) : false; };
const W = +opt("w", "1600"), H = +opt("h", "1000"), scale = +opt("scale", "2");
const steps = JSON.parse(opt("steps", "[]"));
const dark = flag("dark");
const [out, url, scrollY = "0"] = args;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: chrome(), headless: true, userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "snap-")), args: ["--hide-scrollbars"] });
try {
  const page = await browser.newPage();
  page.on("request", (r) => { if (/\/api\/chat/.test(r.url())) console.log("  WARNING chat request", r.url()); });
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: dark ? "dark" : "light" }, { name: "prefers-reduced-motion", value: "reduce" }]);
  await page.setViewport({ width: W, height: H, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "networkidle2", timeout: 90000 });
  await sleep(1500);
  // walk down the page so lazy images load, then come back
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < Math.min(total, +scrollY + 2 * H); y += 600) { await page.evaluate((v) => window.scrollTo(0, v), y); await sleep(250); }
  await page.evaluate((v) => window.scrollTo(0, v), +scrollY);
  await sleep(2500);
  for (const s of steps) {
    if (s.wait) await sleep(s.wait);
    else if (s.click) { if (Array.isArray(s.click)) await page.mouse.click(...s.click); else await page.click(s.click); }
    else if (s.type) await page.keyboard.type(s.type, { delay: 60 });
    else if (s.key) await page.keyboard.press(s.key);
    else if (s.move) await page.mouse.move(...s.move);
  }
  await page.screenshot({ path: out });
  const info = await page.evaluate(() => ({ y: window.scrollY, h: document.documentElement.scrollHeight, theme: document.documentElement.className }));
  console.log(out, JSON.stringify(info));
} finally { await browser.close(); }
