// Records the live docs site at 2x for the film's screen clips, which ../scripts/shoot.mjs
// cannot do: its recordings are scaled down to 1x, too soft for terminal text in a large mount.
// It drives the page in real time, like shoot.mjs, and keeps every screencast frame Chrome
// sends (JPEG, full device pixels) with its timestamp, then rebuilds the clip at a constant
// 30 fps from those timestamps and crops it. Nothing on the page is changed.
//
//   node scripts/rec2x.mjs <url> '<steps json>' [--size 1600x1000] [--scale 2]
//
// Steps (as in shoot.mjs, plus a typing delay and a smooth scroll):
//   {"wait": 800}  {"waitFor": "selector"}  {"click": "selector"} or {"click": [x, y]}
//   {"clickSel": "selector", "nth": 2}   clicks the third match where it is on screen
//   {"type": "qq build", "delay": 110}   {"key": "Enter"}   {"move": [x, y]}
//   {"scroll": 300, "ms": 700}           scrolls the wheel by 300 px over 0.7 s
//   {"scrollTo": 780, "ms": 500}         wheels the page to that scroll position
//   {"focus": "selector"}                focuses an element (a text field, before typing)
//   {"shot": "name", "crop": [x, y, w, h]}   assets/captures/name@2x.png (and name.png at 1x)
//   {"record": "name", "crop": [x, y, w, h], "during": [...], "tail": 1500}
//        runs `during` while recording, then keeps recording `tail` ms; writes
//        assets/captures/name.mp4 (the crop at 2x, H.264, 30 fps, no sound)
// Coordinates and crops are CSS pixels in the viewport.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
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
if (!url || !stepsJson) {
  console.error("usage: node scripts/rec2x.mjs <url> '<steps json>' [--size 1600x1000] [--scale 2]");
  process.exit(1);
}
const steps = JSON.parse(stepsJson);
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const dir = path.join(film, "assets/captures");
fs.mkdirSync(dir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "rec2x-")),
  // The screencast sends the window's own pixels, not the emulated ones, so the window itself
  // runs at the scale.
  args: ["--hide-scrollbars", "--force-color-profile=srgb", `--force-device-scale-factor=${scale}`, `--window-size=${w},${h}`, ...(process.getuid?.() === 0 ? ["--no-sandbox"] : [])],
});
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(60000);
  page.on("pageerror", (e) => console.log(`  page exception: ${String(e.message).slice(0, 200)}`));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
  const client = await page.createCDPSession();

  const wheel = async (dy, ms, at) => {
    if (at) await page.mouse.move(at[0], at[1]);
    // eased by the clock, so the scroll takes `ms` however long each wheel event takes
    const t0 = Date.now();
    let done = 0;
    for (;;) {
      const p = Math.min(1, (Date.now() - t0) / ms);
      const want = Math.round((dy * (1 - Math.cos(Math.PI * p))) / 2);
      if (want !== done) await page.mouse.wheel({ deltaY: want - done });
      done = want;
      if (p >= 1) break;
      await sleep(12);
    }
  };
  let rec0 = null; // when the current recording started (s), for the step log
  const stamp = (what) => rec0 !== null && console.log(`  ${(Date.now() / 1000 - rec0).toFixed(2)} s  ${what}`);
  const run = async (s) => {
    if (!s.wait && !s.record && !s.move) stamp(JSON.stringify(s).slice(0, 90));
    if (s.wait) await sleep(s.wait);
    else if (s.waitFor) await page.waitForSelector(s.waitFor);
    else if (s.click) {
      if (Array.isArray(s.click)) await page.mouse.click(s.click[0], s.click[1]);
      else await page.click(s.click);
    } else if (s.clickSel) {
      // the nth match, clicked where it is (scroll first so it is in view)
      const all = await page.$$(s.clickSel);
      const el = all[s.nth ?? 0];
      if (!el) throw new Error(`no match ${s.clickSel} #${s.nth ?? 0}`);
      const b = await el.boundingBox();
      await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
      console.log(`  clicked ${s.clickSel} #${s.nth ?? 0} at ${Math.round(b.x + b.width / 2)},${Math.round(b.y + b.height / 2)}`);
    } else if (s.scrollTo !== undefined) {
      const y = await page.evaluate(() => window.scrollY);
      await wheel(s.scrollTo - y, s.ms ?? 600, s.at);
      await sleep(120);
      console.log(`  scrolled ${y} -> ${await page.evaluate(() => window.scrollY)} (wanted ${s.scrollTo})`);
    } else if (s.focus) await page.focus(s.focus);
    else if (s.key) await page.keyboard.press(s.key);
    else if (s.type) await page.keyboard.type(s.type, { delay: s.delay ?? 90 });
    else if (s.move) await page.mouse.move(s.move[0], s.move[1]);
    else if (s.scroll) await wheel(s.scroll, s.ms ?? 600, s.at);
    else if (s.shot) {
      const big = path.join(dir, `${s.shot}@${scale}x.png`);
      const small = path.join(dir, `${s.shot}.png`);
      const clip = s.crop ? { x: s.crop[0], y: s.crop[1], width: s.crop[2], height: s.crop[3] } : undefined;
      await page.screenshot({ path: big, clip });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", `scale=iw/${scale}:-1:flags=lanczos`, small]);
      console.log(big);
    } else if (s.record) {
      const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `rec2x-${s.record}-`));
      const frames = [];
      const onFrame = async ({ data, metadata, sessionId }) => {
        frames.push({ t: metadata.timestamp, data });
        try {
          await client.send("Page.screencastFrameAck", { sessionId });
        } catch {}
      };
      client.on("Page.screencastFrame", onFrame);
      await client.send("Page.startScreencast", { format: "jpeg", quality: 95, everyNthFrame: 1, maxWidth: Math.round(w * scale), maxHeight: Math.round(h * scale) });
      const t0 = Date.now() / 1000;
      rec0 = t0;
      for (const d of s.during ?? []) await run(d);
      await sleep(s.tail ?? 1500);
      const t1 = Date.now() / 1000;
      rec0 = null;
      await client.send("Page.stopScreencast");
      client.off("Page.screencastFrame", onFrame);
      if (!frames.length) throw new Error("no frames recorded");
      // The clip starts when recording started: the first frame stands in for the time before it.
      const start = Math.min(t0, frames[0].t), end = Math.max(t1, frames[frames.length - 1].t + 0.05);
      let list = "ffconcat version 1.0\n";
      frames.forEach((f, i) => {
        const file = path.join(tmp, `f${String(i).padStart(5, "0")}.jpg`);
        fs.writeFileSync(file, Buffer.from(f.data, "base64"));
        const from = i === 0 ? start : f.t;
        const to = i + 1 < frames.length ? frames[i + 1].t : end;
        list += `file '${file}'\nduration ${Math.max(0.001, to - from).toFixed(4)}\n`;
      });
      list += `file '${path.join(tmp, `f${String(frames.length - 1).padStart(5, "0")}.jpg`)}'\n`;
      fs.writeFileSync(path.join(tmp, "list.txt"), list);
      const size = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", path.join(tmp, "f00000.jpg")], { encoding: "utf8" }).trim();
      const [fw] = size.split(",").map(Number);
      const k = fw / w; // device pixels per CSS pixel in the frames
      const c = s.crop ?? [0, 0, w, h];
      const crop = `crop=${Math.round(c[2] * k)}:${Math.round(c[3] * k)}:${Math.round(c[0] * k)}:${Math.round(c[1] * k)}`;
      const mp4 = path.join(dir, `${s.record}.mp4`);
      // -t: the concat demuxer gives the repeated last entry a duration of its own; cut at the real end
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", path.join(tmp, "list.txt"), "-an", "-t", (end - start).toFixed(3), "-vf", `fps=30,${crop},format=yuv420p`, "-c:v", "libx264", "-crf", "12", "-preset", "slow", "-g", "30", "-movflags", "+faststart", mp4]);
      if (process.env.REC_KEEP) console.log(`  frames kept in ${tmp}`);
      else fs.rmSync(tmp, { recursive: true, force: true });
      console.log(`${mp4}  ${frames.length} frames over ${(end - start).toFixed(2)} s, frame ${size}, crop ${crop}`);
    } else throw new Error(`unknown step ${JSON.stringify(s)}`);
  };
  for (const s of steps) await run(s);
} finally {
  await browser.close();
}
