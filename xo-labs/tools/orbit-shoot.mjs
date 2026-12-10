// Captures the live XO Labs site for this film. Built on ../scripts/shoot.mjs (same browser
// flags, same 2x shots and 1600x1000 recordings) with the few steps a moving orbit needs,
// which shoot.mjs cannot do: find a globe where it is at that moment and press on it.
//
//   node tools/orbit-shoot.mjs '<steps json>' [--size 1600x1000] [--scale 2] [--url <url>]
//
// Steps (besides shoot.mjs's wait, drag, move, shot, record with during):
//   {"at": 9.5}                       wait until 9.5 s after the scene's first globe label
//                                     appeared (the orbit's drift is timed from there)
//   {"globe": "Products", "do": "move" | "click"}
//                                     move to, or click on, that globe's centre: its label
//                                     sits R x 1.42 above the centre (js/scene.js:478), so
//                                     the centre is found from the label and the globe's
//                                     on-screen size
//   {"drag": [[x1, y1], [x2, y2]], "steps": 60, "pause": 0}
//                                     a drag in 60 moves with no pause between them (about
//                                     50 moves a second here, close to a hand's 60)
//   {"globe": "Products", "do": "move", "from": [260, 120]}
//                                     jump to that offset from the globe first, then glide on
//   {"record": "name", "ms": 7000, "full": true, "out": [2400, 1500]}
//                                     record at the page's device pixels, saved at 2400x1500
//   {"record": ..., "thenShot": "name"} also take a 2x still the moment the recording stops
//   {"log": "<js expression>"}        print a value from the page
//
// A click here is a real press and release on the canvas with no movement, which the site
// reads as a click (moved < 6 px, js/scene.js:371).

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const film = process.cwd();
const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args.splice(i, 2)[1] : dflt;
};
const [w, h] = opt("size", "1600x1000").split("x").map(Number);
const scale = Number(opt("scale", "2"));
const url = opt("url", "https://exp-xo-orbit-xo-gs1yjdo.dev.apps.hello-xo.nl/");
const steps = JSON.parse(args[0]);
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const dir = path.join(film, "assets/captures");
fs.mkdirSync(dir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "xolabs-shoot-")),
  protocolTimeout: 180000,
  args: [
    "--hide-scrollbars",
    "--ignore-gpu-blocklist",
    "--enable-gpu-rasterization",
    "--use-angle=metal",
    "--autoplay-policy=no-user-gesture-required",
    ...(process.getuid?.() === 0 ? ["--no-sandbox"] : []),
  ],
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(90000);
  page.on("console", (m) => m.type() === "error" && console.log(`  page error: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => console.log(`  page exception: ${String(e.message).slice(0, 200)}`));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForSelector(".globe-label", { timeout: 90000 });
  const t0 = Date.now();
  console.log(`  scene up at ${new Date(t0).toISOString()}`);

  // The globe's centre on screen: the label's anchor is the projection of the point R x 1.42
  // (x the hover scale) above the centre; its size on screen follows from the label's depth.
  // We read the anchor from the label's transform and step down by the projected offset,
  // found by sampling: the distance from anchor to centre scales with 1/depth like the radius.
  const centreOf = async (name) =>
    page.evaluate((name) => {
      const l = [...document.querySelectorAll(".globe-label")].find((x) => x.textContent === name);
      const m = /translate3d\(([-\d.]+)px, ([-\d.]+)px/.exec(l.style.transform);
      const r = l.getBoundingClientRect();
      return { ax: +m[1], ay: +m[2], top: r.top, bottom: r.bottom, cls: l.className };
    }, name);

  const R = { Work: 0.62, Products: 0.5, Solutions: 0.46, Notes: 0.44, Videos: 0.52 }; // content.js sizes
  const ppu = h / (2 * Math.tan((36 / 2) * Math.PI / 180) * 8.6); // px per world unit at the orbit centre
  const run = async (s) => {
    if (s.wait) await sleep(s.wait);
    else if (s.at !== undefined) await sleep(Math.max(0, s.at * 1000 - (Date.now() - t0)));
    else if (s.log) console.log(`  ${s.log} = ${JSON.stringify(await page.evaluate(s.log))}`);
    else if (s.globe) {
      const c = await centreOf(s.globe);
      const x = Math.round(c.ax), y = Math.round(c.ay + R[s.globe] * 1.42 * ppu);
      console.log(`  ${s.do} ${s.globe} at (${x}, ${y}) [label ${c.cls}] t=${((Date.now() - t0) / 1000).toFixed(2)}s`);
      if (s.do === "move") {
        // glide in from an offset (an empty patch of sky), so no other globe is crossed
        if (s.from) await page.mouse.move(x + s.from[0], y + s.from[1]);
        if (s.from) await sleep(s.settle ?? 250);
        await page.mouse.move(x, y, { steps: s.steps ?? 12 });
      }
      else if (s.do === "click") {
        await page.mouse.move(x, y);
        await page.mouse.down();
        await sleep(90);
        await page.mouse.up();
      }
    } else if (s.drag) {
      const [[x1, y1], [x2, y2]] = s.drag;
      // steps and pause (ms between moves) set the pointer's event rate; a hand gives about
      // 60 events a second, and each event sets the orbit's speed from its own dx
      const n = s.steps ?? Math.max(8, Math.round((s.ms ?? 500) / 16));
      const pause = s.pause ?? (s.ms ?? 500) / n;
      await page.mouse.move(x1, y1);
      await page.mouse.down();
      console.log(`  drag down at (${x1}, ${y1}) t=${((Date.now() - t0) / 1000).toFixed(2)}s`);
      for (let i = 1; i <= n; i++) {
        await page.mouse.move(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n);
        if (pause) await sleep(pause);
      }
      await page.mouse.up();
      console.log(`  drag up at (${x2}, ${y2}) t=${((Date.now() - t0) / 1000).toFixed(2)}s`);
    } else if (s.move) await page.mouse.move(s.move[0], s.move[1], { steps: s.steps ?? 1 });
    else if (s.shot) {
      const big = path.join(dir, `${s.shot}@${scale}x.png`);
      const small = path.join(dir, `${s.shot}.png`);
      await page.screenshot({ path: big });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", `scale=${w}:-1:flags=lanczos`, small]);
      console.log(`  ${big} t=${((Date.now() - t0) / 1000).toFixed(2)}s`);
    } else if (s.record) {
      const webm = path.join(os.tmpdir(), `xolabs-${process.pid}-${s.record}.webm`);
      const mp4 = path.join(dir, `${s.record}.mp4`);
      // "full": true keeps the device pixels (3200x2000 at 2x); "out": [w, h] sets the MP4's size
      const rec = await page.screencast({ path: webm, scale: s.full ? 1 : 1 / scale });
      const [ow, oh] = s.out ?? [w, h];
      const r0 = Date.now();
      console.log(`  record ${s.record} from t=${((r0 - t0) / 1000).toFixed(2)}s`);
      for (const d of s.during ?? []) await run(d);
      await sleep(Math.max(0, (s.ms ?? 6000) - (Date.now() - r0)));
      await rec.stop();
      if (s.thenShot) await run({ shot: s.thenShot }); // the settled state, before the encode
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", webm, "-an", "-vf", `fps=30,scale=${ow}:${oh}:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-crf", "16", "-preset", "slow", "-g", "30", "-movflags", "+faststart", mp4]);
      const probe = execFileSync("ffprobe", ["-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", webm], { encoding: "utf8" }).trim();
      fs.rmSync(webm, { force: true });
      console.log(`  ${mp4} (${probe} source frames in ${((Date.now() - r0) / 1000).toFixed(1)} s)`);
    } else throw new Error(`unknown step ${JSON.stringify(s)}`);
  };
  for (const s of steps) await run(s);
} finally {
  await browser.close();
}
