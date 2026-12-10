// Drives the live "How a Tree Eats Air" page through its own controls and captures what it
// shows. It does what ../scripts/shoot.mjs cannot: wait on the simulation's own clock (the
// header's day and hour), and move a slider to an exact value. Everything goes through the
// page's real buttons and inputs; nothing on the page is changed or redrawn.
//
//   node scripts/drive.mjs '<steps json>' [--url <url>] [--size 1600x1000] [--scale 2]
//
// Steps, in order:
//   {"wait": 3000}                    real time
//   {"pause": true} / {"play": true}  the Pause / Play button (only if it is not already so)
//   {"reset": true}                   the Reset button
//   {"species": "redwood"}            Deciduous, Evergreen or Redwood
//   {"slider": "cWater", "value": 10, "ms": 1200}   drag that slider's thumb with the mouse
//                                     to the value (ms 0: one step, still a real drag)
//   {"until": [172, 12]}              run fast to day 172 of the year, then slowly to that hour,
//                                     and pause there (speed is put back to 4 d/s after)
//   {"jump": 1000}                    the "+1000 yr" button (1, 10, 100, 1000)
//   {"click": "#btnMathMode"}         any selector
//   {"shot": "name"}                  assets/captures/name@2x.png and name.png
//   {"record": "name", "ms": 6000, "during": [...]}   a muted 30 fps MP4 of the page
//   {"log": true}                     print the header clock and the accounting panel
//   {"wheel": 600, "at": [600, 500]}  scroll the mouse wheel there
//   {"rects": ["#statMass"]}          print where those elements sit (CSS px)
//   {"speedTo": 0}                    the Speed slider (0 is 0.5 d/s ... 5 is 90 d/s)
//   {"tap": 60}                       Play, and Pause again 60 ms later
//   record also takes "crop": [x, y, w, h] in CSS px, and "half": true for 1x pixels
//   {"film": "name", "frames": 300, "crop": [x, y, w, h], "at": {"30": [{"click": "#jy1"}]},
//    "logAt": [299], "keep": [0, 299], "frameDir": ".hyperframes/frames-x"}   frame by frame at 2x: the page clock advances 1/30 s
//                                     per frame and steps listed under a frame index run first

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const film = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args.splice(i, 2)[1] : dflt;
};
const url = opt("url", "https://exp-trees-xo-v814b31.dev.apps.hello-xo.nl/");
const [w, h] = opt("size", "1600x1000").split("x").map(Number);
const scale = Number(opt("scale", "2"));
const steps = JSON.parse(args[0] || "[]");
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const dir = path.join(film, "assets/captures");
fs.mkdirSync(dir, { recursive: true });

// scratch (the browser profile, frames on their way to a clip) stays in the film's own
// ignored .hyperframes/ folder and is removed at the end
const work = path.join(film, ".hyperframes/drive");
fs.mkdirSync(work, { recursive: true });
const profile = fs.mkdtempSync(path.join(work, "profile-"));
const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: profile,
  protocolTimeout: 600000,
  args: ["--hide-scrollbars", "--ignore-gpu-blocklist", "--enable-gpu-rasterization", "--use-angle=metal", ...(process.getuid?.() === 0 ? ["--no-sandbox"] : [])],
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(600000);
  page.on("console", (m) => m.type() === "error" && console.log(`  page error: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => console.log(`  page exception: ${String(e.message).slice(0, 200)}`));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  // The page's clock (performance.now and requestAnimationFrame) runs free, exactly as usual,
  // until a "film" step holds it and advances it one video frame at a time. The page's own
  // code is untouched: it simply sees time pass 1/30 s per frame while each frame is shot.
  await page.evaluateOnNewDocument(() => {
    const realRAF = window.requestAnimationFrame.bind(window), realNow = performance.now.bind(performance);
    let held = false, fake = 0, offset = 0, queue = [];
    performance.now = () => (held ? fake : realNow() - offset);
    window.requestAnimationFrame = (cb) => {
      if (held) { queue.push(cb); return queue.length; }
      return realRAF((t) => (held ? queue.push(cb) : cb(t - offset)));
    };
    window.__clock = {
      hold() { fake = realNow() - offset; held = true; },
      tick(ms) { fake += ms; const q = queue; queue = []; q.forEach((cb) => cb(fake)); },
      release() { offset = realNow() - fake; held = false; const q = queue; queue = []; q.forEach((cb) => realRAF((t) => cb(t - offset))); },
    };
  });
  await page.goto(url, { waitUntil: "load", timeout: 90000 });
  await sleep(1500);

  const running = () => page.$eval("#btnPlay", (b) => /Pause/.test(b.textContent));
  const clock = () =>
    page.evaluate(() => {
      const t = (id) => document.getElementById(id).textContent;
      const [hh, mm] = t("clkTime").split(":").map(Number);
      return { year: t("clkYear"), season: t("clkSeason"), day: Number(t("clkDay").replace(/\D/g, "")), hour: hh + mm / 60, time: t("clkTime"), temp: t("clkTemp") };
    });
  // A slider thumb's centre for a value: the track runs between half a thumb (14 px) from each end.
  const thumbAt = (id, v) =>
    page.$eval(`#${id}`, (el, v) => {
      const r = el.getBoundingClientRect(), min = +el.min, max = +el.max, tw = 14;
      return { x: r.left + tw / 2 + ((v - min) / (max - min)) * (r.width - tw), y: r.top + r.height / 2, now: r.left + tw / 2 + ((+el.value - min) / (max - min)) * (r.width - tw) };
    }, v);
  const drag = async (id, v, ms = 800) => {
    const a = await thumbAt(id, v);
    const n = Math.max(1, Math.round(ms / 16));
    await page.mouse.move(a.now, a.y);
    await page.mouse.down();
    for (let i = 1; i <= n; i++) {
      await page.mouse.move(a.now + ((a.x - a.now) * i) / n, a.y);
      if (ms) await sleep(ms / n);
    }
    await page.mouse.up();
    const got = await page.$eval(`#${id}`, (el) => el.value);
    if (Number(got) !== v) {
      // the last pixel can land one step off: nudge with the keyboard, as a user would
      await page.focus(`#${id}`);
      for (let i = 0; i < 400 && Number(await page.$eval(`#${id}`, (el) => el.value)) !== v; i++) {
        await page.keyboard.press(Number(await page.$eval(`#${id}`, (el) => el.value)) < v ? "ArrowRight" : "ArrowLeft");
      }
    }
    console.log(`  ${id} = ${await page.$eval(`#${id}`, (el) => el.value)}`);
  };
  const log = async (name) => {
    const d = await page.evaluate(() => {
      const t = (id) => document.getElementById(id)?.textContent;
      return Object.fromEntries(["clkYear", "clkSeason", "clkTime", "clkDay", "clkTemp", "statMass", "statMassU", "statMassSub", "lgLeaf", "lgStem", "lgBranch", "lgRoot", "rGPP", "rResp", "rNPP", "tankPct", "cumCO2", "cumO2", "cumH2O", "cumWood", "fxCO2", "fxO2", "fxSug", "leafHint", "treeHint", "narTitle", "vSpeed", "vSun", "vCO2", "vWater", "vTemp", "mIter", "mDay", "mDt"].map((id) => [id, t(id)]));
    });
    console.log("  " + Object.entries(d).map(([k, v]) => `${k}=${v}`).join(" | "));
    // every shot's readouts, with the time it was taken, for FACTS.md
    if (name) fs.appendFileSync(path.join(dir, "drive-log.jsonl"), JSON.stringify({ shot: name, at: new Date().toISOString(), url, ...d }) + "\n");
  };

  const run = async (s) => {
    if (s.wait) await sleep(s.wait);
    else if (s.pause) { if (await running()) await page.click("#btnPlay"); }
    else if (s.play) { if (!(await running())) await page.click("#btnPlay"); }
    else if (s.reset) await page.click("#btnReset");
    else if (s.species) await page.click({ deciduous: "#btnDecid", evergreen: "#btnEver", redwood: "#btnRedwood" }[s.species]);
    else if (s.slider) await drag(s.slider, s.value, s.ms ?? 800);
    else if (s.until) {
      const [day, hour] = s.until;
      const speed0 = Number(await page.$eval("#cSpeed", (el) => el.value));
      const ahead = (await clock()).day;
      const gap = (day - ahead + 365) % 365;
      if (!(await running())) await page.click("#btnPlay");
      if (gap > 6) {
        await drag("cSpeed", 5, 0); // 90 d/s to within a few days
        await page.waitForFunction((d) => { const n = Number(document.getElementById("clkDay").textContent.replace(/\D/g, "")); const g = (d - n + 365) % 365; return g >= 1 && g <= 5; }, { polling: "raf" }, day);
      }
      await drag("cSpeed", s.slow ?? 1, 0); // 1 d/s
      await page.waitForFunction((d, hr) => {
        const n = Number(document.getElementById("clkDay").textContent.replace(/\D/g, ""));
        const [hh, mm] = document.getElementById("clkTime").textContent.split(":").map(Number);
        return n === d && hh + mm / 60 >= hr;
      }, { polling: "raf" }, day, hour);
      await page.click("#btnPlay");
      await drag("cSpeed", s.speed ?? speed0, 0);
      console.log(`  paused at ${JSON.stringify(await clock())}`);
    } else if (s.jump) {
      const t0 = Date.now();
      await page.click(`#jy${s.jump}`);
      await sleep(400);
      console.log(`  +${s.jump} yr in ${Date.now() - t0} ms: ${JSON.stringify(await clock())}`);
    } else if (s.click) await page.click(s.click);
    else if (s.log) await log();
    else if (s.shot) {
      const big = path.join(dir, `${s.shot}@${scale}x.png`);
      const small = path.join(dir, `${s.shot}.png`);
      await page.screenshot({ path: big });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", `scale=${w}:-1:flags=lanczos`, small]);
      console.log(big);
      await log(s.shot);
    } else if (s.record) {
      // crop is in CSS px; the clip keeps the page's own pixels (2x) unless half is set
      const webm = path.join(work, `${process.pid}-${s.record}.webm`);
      const mp4 = path.join(dir, `${s.record}.mp4`);
      const opts = { path: webm, quality: 6 };
      if (s.crop) opts.crop = { x: s.crop[0], y: s.crop[1], width: s.crop[2], height: s.crop[3] };
      if (s.half) opts.scale = 1 / scale;
      const rec = await page.screencast(opts);
      const t0 = Date.now();
      for (const d of s.during ?? []) await run(d);
      await sleep(Math.max(0, (s.ms ?? 6000) - (Date.now() - t0)));
      await rec.stop();
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", webm, "-an", "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-crf", "14", "-preset", "slow", "-g", "30", "-movflags", "+faststart", mp4]);
      fs.rmSync(webm, { force: true });
      console.log(mp4);
    } else if (s.film) {
      // frame by frame: hold the page clock, then for each frame run that frame's steps,
      // advance the clock 1/fps s and screenshot the crop at the device scale (2x)
      const fps = s.fps ?? 30, n = s.frames ?? 300;
      const [cx, cy, cw, ch] = s.crop ?? [0, 0, w, h];
      const tmp = fs.mkdtempSync(path.join(work, `film-${s.film}-`));
      await page.evaluate(() => window.__clock.hold());
      const t0 = Date.now();
      for (let i = 0; i < n; i++) {
        for (const d of s.at?.[i] ?? []) await run(d);
        await page.evaluate((ms) => window.__clock.tick(ms), 1000 / fps);
        await page.screenshot({ path: path.join(tmp, `${String(i).padStart(5, "0")}.png`), clip: { x: cx, y: cy, width: cw, height: ch } });
        if (s.logAt?.includes(i)) await log(`${s.film}#${i}`);
      }
      await page.evaluate(() => window.__clock.release());
      const mp4 = path.join(dir, `${s.film}.mp4`);
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", path.join(tmp, "%05d.png"), "-an", "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2,format=yuv420p", "-c:v", "libx264", "-crf", "14", "-preset", "slow", "-g", String(fps), "-movflags", "+faststart", mp4]);
      if (s.keep != null) for (const k of [].concat(s.keep)) fs.copyFileSync(path.join(tmp, `${String(k).padStart(5, "0")}.png`), path.join(dir, `${s.film}-f${k}.png`));
      if (s.frameDir) {
        // keep the 2x PNG frames for crops made later with ffmpeg
        const keepDir = path.join(film, s.frameDir);
        fs.rmSync(keepDir, { recursive: true, force: true });
        fs.mkdirSync(path.dirname(keepDir), { recursive: true });
        fs.renameSync(tmp, keepDir);
        console.log(`  frames kept in ${keepDir}`);
      } else fs.rmSync(tmp, { recursive: true, force: true });
      console.log(`${mp4}  (${n} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
    } else if (s.rects) {
      // where elements sit on the page (CSS px), for placing callouts on a capture
      const r = await page.evaluate((sels) => sels.map((q) => { const e = document.querySelector(q); if (!e) return [q, null]; const b = e.getBoundingClientRect(); return [q, [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]]; }), s.rects);
      for (const [q, b] of r) console.log(`  ${q}  ${JSON.stringify(b)}`);
    } else if (s.wheel) {
      if (s.at) await page.mouse.move(s.at[0], s.at[1]);
      await page.mouse.wheel({ deltaY: s.wheel });
      await sleep(300);
    } else if (s.speedTo != null) await drag("cSpeed", s.speedTo, 0);
    else if (s.tap) {
      // Play, then Pause after `tap` ms: the simulation runs a few frames with the new settings
      await page.click("#btnPlay");
      await sleep(s.tap);
      await page.click("#btnPlay");
    } else throw new Error(`unknown step ${JSON.stringify(s)}`);
  };
  for (const s of steps) await run(s);
} finally {
  await browser.close();
  fs.rmSync(profile, { recursive: true, force: true });
}
