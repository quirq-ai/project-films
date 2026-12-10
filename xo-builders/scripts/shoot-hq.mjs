// A copy of ../scripts/shoot.mjs (the series' capture script) for this film's clips, changed in
// one place: recordings keep the screencast's full size and a low CRF. Chrome's screencast
// sends frames at the viewport's CSS size whatever the device scale (tested: 1600x1000 at
// scale 2, even with maxWidth 3200), so shoot.mjs's scale 1/scale halved them and VP9 CRF 30
// blurred the app's small type. A record step may also crop to a region and scale it to the
// size it is shown at in the film:
//   {"record": "name", "ms": 9000, "crop": [x, y, w, h], "out": [W, H], "during": [...]}
// crop is in CSS pixels of the viewport; out is the MP4's size in pixels.
//
//   node scripts/shoot-hq.mjs <url> '<steps json>' [--size 1600x1000] [--scale 2]
//

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const film = process.cwd();
if (!fs.existsSync(path.join(film, "src/film.mjs"))) {
  console.error("run this from a film folder (one with src/film.mjs)");
  process.exit(1);
}
const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args.splice(i, 2)[1] : dflt;
};
const [w, h] = opt("size", "1600x1000").split("x").map(Number);
const scale = Number(opt("scale", "2"));
const timeout = Number(opt("timeout", "90000"));
const [url, stepsJson] = args;
if (!url || !stepsJson) {
  console.error("usage: node scripts/shoot-hq.mjs <url> '<steps json>' [--size 1600x1000] [--scale 2] [--timeout 90000]");
  process.exit(1);
}
const steps = JSON.parse(stepsJson);
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const dir = path.join(film, "assets/captures");
fs.mkdirSync(dir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "shoot-")),
  protocolTimeout: timeout * 2,
  args: [
    "--hide-scrollbars",
    "--ignore-gpu-blocklist",
    "--enable-gpu-rasterization",
    "--use-angle=metal",
    "--enable-unsafe-webgpu",
    "--enable-features=SharedArrayBuffer",
    "--autoplay-policy=no-user-gesture-required",
    ...(process.getuid?.() === 0 ? ["--no-sandbox"] : []),
  ],
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(timeout);
  page.on("console", (m) => m.type() === "error" && console.log(`  page error: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => console.log(`  page exception: ${String(e.message).slice(0, 200)}`));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout });
  const run = async (s) => {
    if (s.wait) await sleep(s.wait);
    else if (s.waitFor) await page.waitForSelector(s.waitFor, { timeout });
    else if (s.click) {
      if (Array.isArray(s.click)) await page.mouse.click(s.click[0], s.click[1]);
      else await page.click(s.click);
    } else if (s.key) {
      if (s.hold) {
        await page.keyboard.down(s.key);
        await sleep(s.hold);
        await page.keyboard.up(s.key);
      } else await page.keyboard.press(s.key);
    } else if (s.drag) {
      const [[x1, y1], [x2, y2]] = s.drag;
      const n = Math.max(8, Math.round((s.ms ?? 500) / 16));
      await page.mouse.move(x1, y1);
      await page.mouse.down();
      for (let i = 1; i <= n; i++) {
        await page.mouse.move(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n);
        await sleep((s.ms ?? 500) / n);
      }
      await page.mouse.up();
    } else if (s.move) await page.mouse.move(s.move[0], s.move[1]);
    else if (s.wheel) {
      if (s.at) await page.mouse.move(s.at[0], s.at[1]);
      await page.mouse.wheel({ deltaY: s.wheel });
    } else if (s.type) await page.keyboard.type(s.type, { delay: 40 });
    else if (s.shot) {
      const big = path.join(dir, `${s.shot}@${scale}x.png`);
      const small = path.join(dir, `${s.shot}.png`);
      await page.screenshot({ path: big });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", `scale=${w}:-1:flags=lanczos`, small]);
      console.log(big);
    } else if (s.record) {
      const webm = path.join(os.tmpdir(), `shoot-${process.pid}-${s.record}.webm`);
      const mp4 = path.join(dir, `${s.record}.mp4`);
      const rec = await page.screencast({ path: webm, quality: 8 });
      const t0 = Date.now();
      for (const d of s.during ?? []) await run(d);
      await sleep(Math.max(0, (s.ms ?? 6000) - (Date.now() - t0)));
      await rec.stop();
      const [cx, cy, cw, ch] = (s.crop ?? [0, 0, w, h]).map((v) => Math.round(v));
      const [ow, oh] = s.out ?? [w, h];
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", webm, "-an", "-vf", `fps=30,crop=${cw}:${ch}:${cx}:${cy},scale=${ow}:${oh}:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-crf", "14", "-preset", "slow", "-g", "30", "-movflags", "+faststart", mp4]);
      fs.rmSync(webm, { force: true });
      console.log(mp4);
    } else throw new Error(`unknown step ${JSON.stringify(s)}`);
  };
  for (const s of steps) await run(s);
} finally {
  await browser.close();
}
