// Captures the live Technology Atlas in one browser session, so states build on each other
// (a filter, then a click, then a double-click). It is ../scripts/shoot.mjs with three steps
// that script lacks: choosing an option in a <select>, a double-click, and measuring where
// elements sit (for callouts). Every step is a plain user action or a read; nothing is
// injected into the page. Run it from the film folder:
//
//   node scripts/atlas-shoot.mjs <url> <steps.json> [--size 1600x1000] [--scale 2]
//
// Steps (besides shoot.mjs's wait, waitFor, click, key, move, wheel, type, shot, record):
//   {"select": ["select[aria-label='Filter by era']", "industrial"]}   choose an option
//   {"dblclick": "g.graph-node[aria-label^='Electric Telegraph']"}     double-click an element
//   {"boxes": "name", "sels": {"key": "css selector"}}                 write
//        assets/captures/name.boxes.json: each selector's boxes in CSS px of the viewport,
//        plus any text it holds (all matches, in document order)
//   {"text": "name", "sel": "css selector"}                            write the text of
//        every match to assets/captures/name.text.json

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const film = process.cwd();
if (!fs.existsSync(path.join(film, "src/film.mjs"))) {
  console.error("run this from the film folder (one with src/film.mjs)");
  process.exit(1);
}
const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args.splice(i, 2)[1] : dflt;
};
const [w, h] = opt("size", "1600x1000").split("x").map(Number);
const scale = Number(opt("scale", "2"));
const timeout = 90000;
const [url, stepsFile] = args;
if (!url || !stepsFile) {
  console.error("usage: node scripts/atlas-shoot.mjs <url> <steps.json> [--size 1600x1000] [--scale 2]");
  process.exit(1);
}
const steps = JSON.parse(fs.readFileSync(stepsFile, "utf8"));
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const dir = path.join(film, "assets/captures");
fs.mkdirSync(dir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "atlas-shoot-")),
  protocolTimeout: timeout * 2,
  args: ["--hide-scrollbars", "--force-color-profile=srgb", ...(process.getuid?.() === 0 ? ["--no-sandbox"] : [])],
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(timeout);
  page.on("console", (m) => m.type() === "error" && console.log(`  page error: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => console.log(`  page exception: ${String(e.message).slice(0, 200)}`));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "networkidle0", timeout });
  const run = async (s) => {
    if (s.wait) await sleep(s.wait);
    else if (s.waitFor) await page.waitForSelector(s.waitFor, { timeout });
    else if (s.select) await page.select(s.select[0], s.select[1]);
    else if (s.dblclick) await page.click(s.dblclick, { count: 2, delay: 40 });
    else if (s.click) {
      if (Array.isArray(s.click)) await page.mouse.click(s.click[0], s.click[1]);
      else await page.click(s.click);
    } else if (s.key) await page.keyboard.press(s.key);
    else if (s.move) await page.mouse.move(s.move[0], s.move[1]);
    else if (s.wheel) {
      if (s.at) await page.mouse.move(s.at[0], s.at[1]);
      await page.mouse.wheel({ deltaY: s.wheel });
    } else if (s.type) await page.keyboard.type(s.type, { delay: 40 });
    else if (s.boxes) {
      const out = {};
      for (const [key, sel] of Object.entries(s.sels)) {
        out[key] = await page.$$eval(sel, (els) =>
          els.map((e) => {
            const r = e.getBoundingClientRect();
            return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), text: (e.textContent || "").trim().slice(0, 120), label: e.getAttribute("aria-label") || undefined };
          }),
        );
      }
      const f = path.join(dir, `${s.boxes}.boxes.json`);
      fs.writeFileSync(f, JSON.stringify(out, null, 1));
      console.log(f);
    } else if (s.text) {
      const out = await page.$$eval(s.sel, (els) => els.map((e) => (e.textContent || "").trim()));
      const f = path.join(dir, `${s.text}.text.json`);
      fs.writeFileSync(f, JSON.stringify(out, null, 1));
      console.log(f);
    } else if (s.shot) {
      const big = path.join(dir, `${s.shot}@${scale}x.png`);
      const small = path.join(dir, `${s.shot}.png`);
      await page.screenshot({ path: big });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", `scale=${w}:-1:flags=lanczos`, small]);
      console.log(big);
    } else if (s.record) {
      const webm = path.join(os.tmpdir(), `atlas-shoot-${process.pid}-${s.record}.webm`);
      const mp4 = path.join(dir, `${s.record}.mp4`);
      const rec = await page.screencast({ path: webm, scale: 1 / scale });
      const t0 = Date.now();
      for (const d of s.during ?? []) await run(d);
      await sleep(Math.max(0, (s.ms ?? 6000) - (Date.now() - t0)));
      await rec.stop();
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", webm, "-an", "-vf", `fps=30,scale=${w}:${h}:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-crf", "16", "-preset", "slow", "-g", "30", "-movflags", "+faststart", mp4]);
      fs.rmSync(webm, { force: true });
      console.log(mp4);
    } else throw new Error(`unknown step ${JSON.stringify(s)}`);
  };
  for (const s of steps) await run(s);
} finally {
  await browser.close();
}
