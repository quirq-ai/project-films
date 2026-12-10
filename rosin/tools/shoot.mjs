// Rosin's capture tool: project-films/scripts/shoot.mjs plus what Rosin needs. Run it from
// the film folder:
//
//   node tools/shoot.mjs <url> <steps.json> [--size 1600x900] [--scale 2] [--log tools/out/x.json]
//
// Adds to shoot.mjs's steps (wait, waitFor, click, key, drag, move, wheel, type, shot, record):
//   {"down": "selector"} or {"down": [x, y]}   press the mouse and keep it down (a held note)
//   {"up": true}                                 let it go
//   {"downSpot": [string, step]}                 press the mouse on that note's spot on the violin
//                                                (where the app's own overlay draws it: rosin.overlay.spot)
//   {"slide": [x, y], "ms": 400}                 move the held mouse there (slide to glide)
//   {"keydown": "KeyE"} / {"keyup": "KeyE"}      hold a key down / let it go
//   {"select": ["#piece", "spring-1"]}           choose an option in a <select>
//   {"upload": ["#midiFile", "path/to/file.mid"]} give the file input a file, as its file picker would
//   {"mark": "name"}                             note the page and audio-clock time in the log
// Every action is a real mouse or key event. With ?capture in the URL the app exposes its own
// hook (window.rosin, last line of the served bundle); this tool only wraps the app's audio
// calls there (noteOn, noteOff, trill, ensembleNote) to log what was played and when, so the
// film can replay those exact calls through the app's own synth offline (tools/sound.mjs).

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
const [w, h] = opt("size", "1600x900").split("x").map(Number);
const scale = Number(opt("scale", "2"));
const timeout = Number(opt("timeout", "120000"));
const logFile = opt("log", null);
const [url, stepsFile] = args;
const steps = JSON.parse(fs.readFileSync(stepsFile, "utf8"));
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const dir = path.join(film, "assets/captures");
fs.mkdirSync(dir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "rosin-shoot-")),
  protocolTimeout: timeout * 2,
  args: [
    "--hide-scrollbars",
    "--ignore-gpu-blocklist",
    "--enable-gpu-rasterization",
    "--use-angle=metal",
    "--enable-unsafe-webgpu",
    "--enable-features=SharedArrayBuffer",
    "--autoplay-policy=no-user-gesture-required",
  ],
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = { url, size: [w, h], scale, made: new Date().toISOString(), marks: [], recordings: [], shots: [], calls: [] };
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(timeout);
  page.on("console", (m) => m.type() === "error" && console.log(`  page error: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => console.log(`  page exception: ${String(e.message).slice(0, 200)}`));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout });
  // wrap the app's audio calls (only when the app exposes its hook)
  await page.waitForFunction(() => document.readyState !== "loading");
  const hooked = await page.evaluate(() => {
    const go = () => {
      const r = window.rosin;
      if (!r || r.__logged) return !!r;
      r.__logged = true;
      window.__calls = [];
      const a = r.audio;
      for (const fn of ["noteOn", "noteOff", "trill", "ensembleNote", "stopAll", "stopEnsemble"]) {
        const orig = a[fn].bind(a);
        a[fn] = (...args) => {
          window.__calls.push({ fn, args: JSON.parse(JSON.stringify(args)), wall: performance.now(), ctxNow: a.ctx ? a.ctx.currentTime : null, mode: a.mode });
          return orig(...args);
        };
      }
      return true;
    };
    return new Promise((res) => {
      let n = 0;
      const t = setInterval(() => {
        if (go() || ++n > 600) { clearInterval(t); res(!!window.rosin); }
      }, 50);
    });
  });
  console.log(`  hook: ${hooked ? "logging the app's audio calls" : "no window.rosin (add ?capture)"}`);
  const now = () => page.evaluate(() => ({ wall: performance.now(), ctx: window.rosin?.audio?.ctx ? window.rosin.audio.ctx.currentTime : null }));
  const center = async (sel) => {
    const el = await page.waitForSelector(sel, { timeout });
    const b = await el.boundingBox();
    return [b.x + b.width / 2, b.y + b.height / 2];
  };
  let mouse = [0, 0];
  const run = async (s) => {
    if (s.wait) await sleep(s.wait);
    else if (s.waitFor) await page.waitForSelector(s.waitFor, { timeout: s.timeout ?? timeout });
    else if (s.click) {
      if (Array.isArray(s.click)) await page.mouse.click(s.click[0], s.click[1]);
      else await page.click(s.click);
    } else if (s.down) {
      const [x, y] = Array.isArray(s.down) ? s.down : await center(s.down);
      mouse = [x, y];
      await page.mouse.move(x, y);
      await page.mouse.down();
    } else if (s.downSpot) {
      const p = await page.evaluate(([st, step]) => window.rosin.overlay.spot(st, step), s.downSpot);
      mouse = [p.x, p.y];
      await page.mouse.move(p.x, p.y);
      await page.mouse.down();
      log.marks.push({ name: `downSpot ${s.downSpot}`, at: [p.x, p.y], ...(await now()) });
    } else if (s.slide) {
      const n = Math.max(6, Math.round((s.ms ?? 400) / 16));
      const [x2, y2] = Array.isArray(s.slide) ? s.slide : await page.evaluate(([st, step]) => { const p = window.rosin.overlay.spot(st, step); return [p.x, p.y]; }, s.slide.spot);
      const [x1, y1] = mouse;
      for (let i = 1; i <= n; i++) {
        await page.mouse.move(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n);
        await sleep((s.ms ?? 400) / n);
      }
      mouse = [x2, y2];
    } else if (s.keydown) await page.keyboard.down(s.keydown);
    else if (s.keyup) await page.keyboard.up(s.keyup);
    else if (s.select) await page.select(s.select[0], s.select[1]);
    else if (s.upload) {
      const input = await page.$(s.upload[0]);
      await input.uploadFile(path.resolve(film, s.upload[1]));
    } else if (s.up) await page.mouse.up();
    else if (s.mark) log.marks.push({ name: s.mark, ...(await now()) });
    else if (s.key) {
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
    } else if (s.move) {
      mouse = s.move;
      await page.mouse.move(s.move[0], s.move[1]);
    }
    else if (s.wheel) {
      if (s.at) await page.mouse.move(s.at[0], s.at[1]);
      await page.mouse.wheel({ deltaY: s.wheel });
    } else if (s.type) await page.keyboard.type(s.type, { delay: 40 });
    else if (s.shot) {
      const big = path.join(dir, `${s.shot}@${scale}x.png`);
      const small = path.join(dir, `${s.shot}.png`);
      const t = await now();
      await page.screenshot({ path: big });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", `scale=${w}:-1:flags=lanczos`, small]);
      log.shots.push({ name: s.shot, ...t });
      console.log(big);
    } else if (s.record) {
      const webm = path.join(os.tmpdir(), `rosin-shoot-${process.pid}-${s.record}.webm`);
      const mp4 = path.join(dir, `${s.record}.mp4`);
      const before = await now();
      const rs = s.scale ?? 1 / scale; // 1 records the page's device pixels (2x)
      const rec = await page.screencast({ path: webm, scale: rs });
      const t0 = await now();
      const t = Date.now();
      for (const d of s.during ?? []) await run(d);
      await sleep(Math.max(0, (s.ms ?? 6000) - (Date.now() - t)));
      const t1 = await now();
      await rec.stop();
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", webm, "-an", "-vf", `fps=30,scale=${Math.round(w * rs * scale)}:${Math.round(h * rs * scale)}:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-crf", "16", "-preset", "slow", "-g", "30", "-movflags", "+faststart", mp4]);
      const frames = Number(execFileSync("ffprobe", ["-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", mp4], { encoding: "utf8" }).trim());
      fs.rmSync(webm, { force: true });
      log.recordings.push({ name: s.record, ms: s.ms ?? 6000, scale: rs * scale, before, t0, t1, frames });
      console.log(`${mp4} (${frames} frames)`);
    } else throw new Error(`unknown step ${JSON.stringify(s)}`);
  };
  for (const s of steps) await run(s);
  log.calls = await page.evaluate(() => window.__calls ?? []);
} finally {
  await browser.close();
}
if (logFile) {
  fs.mkdirSync(path.dirname(logFile), { recursive: true });
  fs.writeFileSync(logFile, JSON.stringify(log, null, 1));
  console.log(`log: ${logFile} (${log.calls.length} audio calls)`);
}
