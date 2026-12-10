// Frame-stepped captures of the live Kurukshetra web build (Godot 4.7, WebGL 2), adapted from
// ../solar-system/scripts/step-shoot.mjs. Before the page loads, performance.now and
// requestAnimationFrame are replaced, so the game's clock is virtual: while stepping, each video
// frame hands Godot exactly one 1/fps step and is then screenshotted. The recording is smooth
// whatever a frame costs to draw, and the game's own code runs unchanged. Outside a recording
// the clock follows real time.
//
// Why: on this Mac the GPU path (ANGLE Metal) caps a WebGL uniform block at 16 KB, Terrain3D's
// shader needs more, and the battlefield does not draw. ANGLE's SwiftShader path (software,
// 64 KB) draws it correctly but slowly, so the clock is stepped instead of left to real time.
//
//   node scripts/step-shoot.mjs <url> '<steps json>' [--size 1600x1000] [--scale 2] [--angle swiftshader]
//
// Steps (coordinates are CSS pixels in the viewport):
//   {"wait": 8000}                    real time, clock free
//   {"click": [x, y]}                 left click; {"rclick": [x, y]} right click; {"dbl": [x, y]}
//   {"move": [x, y]}                  move the mouse
//   {"drag": [[x1, y1], [x2, y2]], "ms": 600, "button": "right"}
//   {"wheel": 400, "at": [800, 500]}  mouse wheel
//   {"key": "Enter", "times": 1}      press a key; {"down": "KeyW"} / {"up": "KeyW"} hold or release
//   {"shot": "name"}                  assets/captures/name@2x.png and name.png
//   {"peek": "name"}                  a small check image in the scratch folder given by --peek
//   {"freeze": true}                  stop the game's clock (until "free" or a tick)
//   {"free": true}                    let the clock follow real time again
//   {"tick": 30, "ms": 33.3}          advance the clock 30 frames of ms each, no screenshots
//   {"resize": [w, h], "scale": 1}    change the viewport (cheap frames while skipping ahead)
//   {"frames": 180, "fps": 30, "record": "name", "do": [{"at": 30, "key": "Space"},
//      {"at": 40, "down": "KeyW"}, {"at": 70, "up": "KeyW"}, {"at": 80, "mdown": [x, y]},
//      {"at": 100, "mup": true}, {"at": 110, "click": [x, y]}, {"at": 5, "move": [x, y]}]}
//                                     step the frames; actions fire before frame `at` is stepped;
//                                     writes assets/captures/name.mp4 (w x h, fps, no sound)
//   {"log": "text"}                   print a marker in the log
//
// --lock: stand in a pointer lock (headless Chrome refuses one), so the hero view's mouse look
// turns with {"move": [x, y]} steps.
// --serve <dir>: after the steps on the command line, keep the page open and run each
// <dir>/cmd-N.json (N = 1, 2, ...) as it appears, writing <dir>/out-N.txt and then <dir>/done-N.
// {"quit": true} ends it; so does an hour with no command.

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
let [w, h] = opt("size", "1600x1000").split("x").map(Number);
let scale = Number(opt("scale", "2"));
const angle = opt("angle", "swiftshader");
const peekDir = opt("peek", os.tmpdir());
const logFilter = opt("log", "[web-quality]");
const serve = opt("serve", "");
// --lock: headless Chrome refuses pointer lock, so the hero view's mouse look (which needs it)
// never turns. This stands in a pointer lock the page asks for, so mouse moves turn the view.
const lockIdx = args.indexOf("--lock");
const fakeLock = lockIdx >= 0;
if (fakeLock) args.splice(lockIdx, 1);
const [url, stepsJson] = args;
const steps = JSON.parse(stepsJson);
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const dir = path.join(film, "assets/captures");
fs.mkdirSync(dir, { recursive: true });
fs.mkdirSync(peekDir, { recursive: true });

const SHIM = `(() => {
  const realRAF = window.requestAnimationFrame.bind(window);
  const realNow = performance.now.bind(performance);
  let vnow = realNow(), last = realNow(), mode = "free", queue = [], ids = 0;
  performance.now = () => vnow;
  window.requestAnimationFrame = (cb) => { const id = ++ids; queue.push([id, cb]); return id; };
  window.cancelAnimationFrame = (id) => { queue = queue.filter((q) => q[0] !== id); };
  const flush = () => { const q = queue; queue = []; for (const [, cb] of q) { try { cb(vnow); } catch (e) { console.error(String(e)); } } };
  const pump = () => { if (mode === "free") { const r = realNow(); vnow += r - last; last = r; flush(); } realRAF(pump); };
  realRAF(pump);
  window.__vt = {
    step(ms) { mode = "step"; vnow += ms; flush(); return queue.length; },
    free() { last = realNow(); mode = "free"; },
    now() { return vnow; },
  };
})();`;

const LOCK = `(() => {
  let locked = null;
  const tell = () => setTimeout(() => document.dispatchEvent(new Event("pointerlockchange")), 0);
  Object.defineProperty(Document.prototype, "pointerLockElement", { configurable: true, get() { return locked; } });
  Element.prototype.requestPointerLock = function () { locked = this; tell(); return Promise.resolve(); };
  Document.prototype.exitPointerLock = function () { locked = null; tell(); };
})();`;

const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "kstep-")),
  protocolTimeout: 900000,
  args: [
    "--hide-scrollbars", "--ignore-gpu-blocklist", "--enable-gpu-rasterization",
    `--use-angle=${angle}`, ...(angle === "swiftshader" ? ["--enable-unsafe-swiftshader"] : []),
    "--autoplay-policy=no-user-gesture-required",
    ...(process.getuid?.() === 0 ? ["--no-sandbox"] : []),
  ],
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = Date.now();
const stamp = () => `${((Date.now() - t0) / 1000).toFixed(0).padStart(5)}s`;
let outFile = "";
const log = (t) => { console.log(t); if (outFile) fs.appendFileSync(outFile, t + "\n"); };
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(600000);
  page.on("console", (m) => {
    const t = m.text();
    if (t.includes(logFilter) || t.startsWith("[sanjaya]") || t.startsWith("[nav]")) log(`${stamp()}   page: ${t.slice(0, 260)}`);
  });
  page.on("pageerror", (e) => log(`  page exception: ${String(e.message).slice(0, 200)}`));
  await page.evaluateOnNewDocument(SHIM);
  if (fakeLock) await page.evaluateOnNewDocument(LOCK);
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 180000 });
  const mouse = page.mouse;
  const step = async (ms, settle = 20) => {
    await page.evaluate((x) => window.__vt.step(x), ms);
    if (settle) await sleep(settle);
  };
  const doAction = async (a) => {
    if (a.key) { for (let i = 0; i < (a.times ?? 1); i++) await page.keyboard.press(a.key); }
    else if (a.down) await page.keyboard.down(a.down);
    else if (a.up) await page.keyboard.up(a.up);
    else if (a.click && a.shift) { await page.keyboard.down("Shift"); await mouse.click(a.click[0], a.click[1]); await page.keyboard.up("Shift"); }
    else if (a.click) await mouse.click(a.click[0], a.click[1]);
    else if (a.rclick) await mouse.click(a.rclick[0], a.rclick[1], { button: "right" });
    else if (a.dbl) await mouse.click(a.dbl[0], a.dbl[1], { clickCount: 2 });
    else if (a.move) await mouse.move(a.move[0], a.move[1], { steps: a.steps ?? 1 });
    else if (a.mdown) { await mouse.move(a.mdown[0], a.mdown[1]); await mouse.down({ button: a.button ?? "left" }); }
    else if (a.mup) await mouse.up({ button: a.button ?? "left" });
    else if (a.wheel) { if (a.at) await mouse.move(a.at[0], a.at[1]); await mouse.wheel({ deltaY: a.wheel }); }
    else if (a.type) await page.keyboard.type(a.type, { delay: 40 });
    else throw new Error(`unknown action ${JSON.stringify(a)}`);
  };
  const run = async (steps) => { for (const s of steps) {
    if (s.wait) await sleep(s.wait);
    else if (s.log) log(`${stamp()} -- ${s.log}`);
    else if (s.drag) {
      const [[x1, y1], [x2, y2]] = s.drag, n = Math.max(8, Math.round((s.ms ?? 500) / 16));
      await mouse.move(x1, y1);
      await mouse.down({ button: s.button ?? "left" });
      for (let i = 1; i <= n; i++) {
        await mouse.move(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n);
        if (s.stepMs) await step(s.stepMs, 0); else await sleep((s.ms ?? 500) / n);
      }
      await mouse.up({ button: s.button ?? "left" });
    } else if (s.shot) {
      const big = path.join(dir, `${s.shot}@${scale}x.png`), small = path.join(dir, `${s.shot}.png`);
      await page.screenshot({ path: big });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", `scale=${w}:-1:flags=lanczos`, small]);
      log(`${stamp()} shot ${big}`);
    } else if (s.peek) {
      const p = path.join(peekDir, `${s.peek}.jpg`);
      await page.screenshot({ path: p, type: "jpeg", quality: 70 });
      log(`${stamp()} peek ${p}`);
    } else if (s.freeze) await step(0);
    else if (s.free) await page.evaluate(() => window.__vt.free());
    else if (s.tick) { for (let i = 0; i < s.tick; i++) await step(s.ms ?? 1000 / 30, s.settle ?? 5); }
    else if (s.resize) {
      [w, h] = s.resize;
      scale = s.scale ?? scale;
      await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
      await sleep(300);
    } else if (s.frames) {
      const fps = s.fps ?? 30, tmp = fs.mkdtempSync(path.join(os.tmpdir(), `kstep-${s.record}-`));
      const acts = s.do ?? [];
      for (let f = 0; f < s.frames; f++) {
        for (const a of acts.filter((x) => x.at === f)) await doAction(a);
        await step(1000 / fps, s.settle ?? 30);
        await page.screenshot({ path: path.join(tmp, `f${String(f).padStart(5, "0")}.jpg`), type: "jpeg", quality: 95 });
        if (f % 30 === 0) log(`${stamp()}   ${s.record} frame ${f}`);
      }
      const mp4 = path.join(dir, `${s.record}.mp4`);
      if (s.keep) fs.cpSync(tmp, path.join(peekDir, `${s.record}-frames`), { recursive: true });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", path.join(tmp, "f%05d.jpg"), "-an", "-vf", `scale=${w - (w % 2)}:${h - (h % 2)}:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-crf", "16", "-preset", "slow", "-g", "30", "-movflags", "+faststart", mp4]);
      fs.rmSync(tmp, { recursive: true, force: true });
      log(`${stamp()} ${mp4}  (${s.frames} frames)`);
    } else if (s.quit) return false;
    else await doAction(s);
  } return true; };
  let going = await run(steps);
  if (serve) {
    fs.mkdirSync(serve, { recursive: true });
    let n = 1, idle = Date.now();
    log(`${stamp()} serving ${serve}`);
    while (going && Date.now() - idle < 3600000) {
      const cmd = path.join(serve, `cmd-${n}.json`);
      if (!fs.existsSync(cmd)) { await sleep(500); continue; }
      outFile = path.join(serve, `out-${n}.txt`);
      try { going = await run(JSON.parse(fs.readFileSync(cmd, "utf8"))); }
      catch (e) { log(`${stamp()} error: ${String(e.message ?? e).slice(0, 300)}`); }
      fs.writeFileSync(path.join(serve, `done-${n}`), "");
      outFile = ""; n++; idle = Date.now();
    }
  }
} finally {
  await browser.close();
}
