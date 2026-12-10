// Frame-stepped captures of the live Solar System app (react-three-fiber, GPU on). Like
// ../../scripts/shoot.mjs, but the page's animation clock is virtual: before the page loads,
// performance.now and requestAnimationFrame are replaced so that, while recording, each video
// frame hands the app exactly one 1/fps step and is then screenshotted. The recording is smooth
// whatever the screenshot costs, and the app's own code and UI run unchanged. Outside a
// recording the clock follows real time, so the app loads and plays as usual.
//
//   node scripts/step-shoot.mjs <url> '<steps json>' [--size 1600x1000] [--scale 2]
//
// Steps (coordinates are CSS pixels in the viewport):
//   {"wait": 8000}                    real time, clock free
//   {"waitFor": "canvas"}             a selector
//   {"click": "::-p-text(Pause)"}     an element, or {"click": [x, y]}
//   {"drag": [[x1, y1], [x2, y2]], "ms": 600}
//   {"wheel": 400, "at": [800, 500]}  wheel (positive zooms the camera out)
//   {"shot": "name"}                  assets/captures/name@2x.png and name.png
//   {"log": "label"}                  print the app's own date readout
//   {"move": [x, y]}                  move the mouse (to take it off a hovered button)
//   {"freeze": true}                  stop the app's clock until the next recording or tick
//   {"tick": 3}                       advance the clock 3 frames (1/30 s each), no screenshots
//   {"frames": 240, "fps": 30, "record": "name", "do": [{"at": 30, "down": [x, y]},
//      {"at": 31, "to": [x, y], "over": 20}, {"at": 51, "up": true}, {"at": 90, "click": "..."}]}
//                                     step 240 frames; actions fire before frame `at` is stepped;
//                                     writes assets/captures/name.mp4 (1600x1000, 30 fps, no sound)
//                                     and name-frames.txt (the date readout per frame)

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
const [url, stepsJson] = args;
const steps = JSON.parse(stepsJson);
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const dir = path.join(film, "assets/captures");
fs.mkdirSync(dir, { recursive: true });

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
    step(ms) { mode = "step"; vnow += ms; flush(); },
    free() { last = realNow(); mode = "free"; },
  };
})();`;

const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "stepshoot-")),
  protocolTimeout: 600000,
  args: ["--hide-scrollbars", "--ignore-gpu-blocklist", "--enable-gpu-rasterization", "--use-angle=metal", ...(process.getuid?.() === 0 ? ["--no-sandbox"] : [])],
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const readout = (page) => page.evaluate(() => {
  const d = document.querySelector('[data-testid="sim-date"]');
  return d ? `${d.textContent} ${d.nextElementSibling?.textContent ?? ""}`.trim() : "";
});
// the app's own body labels (drei Html), as screen centres: { Earth: [x, y], ... }
const labels = (page) => page.evaluate(() => {
  const out = {};
  for (const e of document.querySelectorAll("div.select-none")) {
    const r = e.getBoundingClientRect();
    if (r.width && r.height) out[e.textContent.trim()] = [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)];
  }
  return out;
});
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(120000);
  page.on("console", (m) => m.type() === "error" && console.log(`  page error: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => console.log(`  page exception: ${String(e.message).slice(0, 200)}`));
  await page.evaluateOnNewDocument(SHIM);
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 120000 });
  const clickAt = async (c) => (Array.isArray(c) ? page.mouse.click(c[0], c[1]) : page.click(c));
  for (const s of steps) {
    if (s.wait) await sleep(s.wait);
    else if (s.waitFor) await page.waitForSelector(s.waitFor);
    else if (s.click) await clickAt(s.click);
    else if (s.drag) {
      const [[x1, y1], [x2, y2]] = s.drag, n = Math.max(8, Math.round((s.ms ?? 500) / 16));
      await page.mouse.move(x1, y1);
      await page.mouse.down();
      for (let i = 1; i <= n; i++) { await page.mouse.move(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n); await sleep((s.ms ?? 500) / n); }
      await page.mouse.up();
    } else if (s.wheel) {
      if (s.at) await page.mouse.move(s.at[0], s.at[1]);
      await page.mouse.wheel({ deltaY: s.wheel });
    } else if (s.shot) {
      const big = path.join(dir, `${s.shot}@${scale}x.png`), small = path.join(dir, `${s.shot}.png`);
      await page.screenshot({ path: big });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", `scale=${w}:-1:flags=lanczos`, small]);
      console.log(`${big}  [${await readout(page)}]`);
    } else if (s.log) console.log(`  ${s.log}: ${await readout(page)} ${JSON.stringify(await labels(page))}`);
    else if (s.key) { for (let i = 0; i < (s.times ?? 1); i++) await page.keyboard.press(s.key); }
    else if (s.focus) await page.focus(s.focus);
    else if (s.move) await page.mouse.move(s.move[0], s.move[1]);
    else if (s.freeze) await page.evaluate(() => window.__vt.step(0));
    else if (s.tick) { for (let i = 0; i < s.tick; i++) { await page.evaluate(() => window.__vt.step(1000 / 30)); await sleep(30); } }
    else if (s.rdrag) {
      const [[x1, y1], [x2, y2]] = s.rdrag, n = Math.max(8, Math.round((s.ms ?? 500) / 16));
      await page.mouse.move(x1, y1);
      await page.mouse.down({ button: "right" });
      for (let i = 1; i <= n; i++) { await page.mouse.move(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n); await sleep((s.ms ?? 500) / n); }
      await page.mouse.up({ button: "right" });
    }
    else if (s.frames) {
      const fps = s.fps ?? 30, tmp = fs.mkdtempSync(path.join(os.tmpdir(), `stepshoot-${s.record}-`));
      const acts = s.do ?? [];
      let drag = null; // { from, to, a, b }
      const log = [];
      for (let f = 0; f < s.frames; f++) {
        for (const a of acts.filter((x) => x.at === f)) {
          if (a.down) { await page.mouse.move(a.down[0], a.down[1]); await page.mouse.down(); drag = { pos: a.down }; }
          else if (a.to) drag = { ...drag, from: drag.pos, to: a.to, a: f, b: f + (a.over ?? 1) };
          else if (a.up) { await page.mouse.up(); drag = null; }
          else if (a.click) await clickAt(a.click);
          else if (a.clickLabel) {
            // click a body a little below its own label (the label floats above the sphere)
            const p = (await labels(page))[a.clickLabel];
            if (!p) throw new Error(`no label ${a.clickLabel} on frame ${f}`);
            await page.mouse.click(p[0] + (a.dx ?? 0), p[1] + (a.dy ?? 30));
            console.log(`  frame ${f}: clicked ${a.clickLabel} at ${p[0] + (a.dx ?? 0)}, ${p[1] + (a.dy ?? 30)}`);
          } else if (a.wheel) { if (a.at2) await page.mouse.move(a.at2[0], a.at2[1]); await page.mouse.wheel({ deltaY: a.wheel }); }
          else if (a.pause) await sleep(a.pause);
        }
        if (drag?.to && f >= drag.a && f <= drag.b) {
          const k = (f - drag.a) / Math.max(1, drag.b - drag.a);
          const p = [drag.from[0] + (drag.to[0] - drag.from[0]) * k, drag.from[1] + (drag.to[1] - drag.from[1]) * k];
          await page.mouse.move(p[0], p[1]);
          drag.pos = p;
        }
        await page.evaluate((ms) => window.__vt.step(ms), 1000 / fps);
        await sleep(s.settle ?? 30); // let React and the date readout catch up
        await page.screenshot({ path: path.join(tmp, `f${String(f).padStart(5, "0")}.jpg`), type: "jpeg", quality: 95 });
        log.push(`${f}\t${await readout(page)}\t${JSON.stringify(await labels(page))}`);
      }
      await page.evaluate(() => window.__vt.free());
      const mp4 = path.join(dir, `${s.record}.mp4`);
      if (s.keep) fs.cpSync(tmp, path.join(dir, `${s.record}-frames`), { recursive: true });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", path.join(tmp, "f%05d.jpg"), "-an", "-vf", `scale=${w - (w % 2)}:${h - (h % 2)}:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-crf", "16", "-preset", "slow", "-g", "30", "-movflags", "+faststart", mp4]);
      fs.writeFileSync(path.join(dir, `${s.record}-frames.txt`), log.join("\n") + "\n");
      fs.rmSync(tmp, { recursive: true, force: true });
      console.log(`${mp4}  (${s.frames} frames)`);
    } else throw new Error(`unknown step ${JSON.stringify(s)}`);
  }
} finally {
  await browser.close();
}
