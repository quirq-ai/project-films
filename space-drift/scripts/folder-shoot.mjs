// Captures Space Drift for real with a folder chosen through its own file chooser. It is
// ../scripts/shoot.mjs (GPU on, real time, 2x shots, short muted MP4 recordings) plus what
// shoot.mjs cannot do here:
//
//   {"choose": "#snapshot-picker", "dir": "/abs/folder"}   click the app's own button, wait
//        for the browser's file chooser it opens and choose that folder in it (the
//        <input webkitdirectory> path every browser offers; nothing is injected into the page)
//   {"until": "<expression>", "ms": 30000}   wait until a read-only expression on the page
//        is true (for example the app's own telemetry: window.__SPACE__.getState())
//   {"state": "name"}     save window.__SPACE__.getState() (the app's read-only diagnostic
//        snapshot) to <log dir>/state-name.json, for FACTS.md
//   {"mark": "label"}     put a marker in the request log
//   {"down": "KeyW"} / {"up": "KeyW"}   hold and release a key across other steps
//
// Every request the page makes is logged (method, url, type) to <log dir>/requests.json, so
// FACTS.md can say what left the browser while a folder was open.
//
//   node scripts/folder-shoot.mjs <url> '<steps json>' --log <dir> [--size 1600x1000] [--scale 2]

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { chrome } from "./chrome.mjs";

const film = process.cwd();
const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args.splice(i, 2)[1] : dflt;
};
const [w, h] = opt("size", "1600x1000").split("x").map(Number);
const scale = Number(opt("scale", "2"));
const timeout = Number(opt("timeout", "120000"));
// The screencast's frames come at the CSS viewport size; --rec-scale 1 keeps them whole
// (the default 1/scale halves them, as ../scripts/shoot.mjs does).
const recScale = Number(opt("rec-scale", String(1 / scale)));
const logDir = opt("log", null);
const [url, stepsJson] = args;
if (!url || !stepsJson || !logDir) {
  console.error("usage: node scripts/folder-shoot.mjs <url> '<steps json>' --log <dir> [--size 1600x1000] [--scale 2]");
  process.exit(1);
}
const steps = JSON.parse(stepsJson);
const dir = path.join(film, "assets/captures");
fs.mkdirSync(dir, { recursive: true });
fs.mkdirSync(logDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "sd-shoot-")),
  protocolTimeout: timeout * 2,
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
const t0 = Date.now();
const requests = [];
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(timeout);
  page.on("console", (m) => m.type() === "error" && console.log(`  page error: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => console.log(`  page exception: ${String(e.message).slice(0, 200)}`));
  page.on("request", (r) => requests.push({ t: Date.now() - t0, method: r.method(), type: r.resourceType(), url: r.url().slice(0, 300), post: r.postData() ? r.postData().length : 0 }));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout });
  const run = async (s) => {
    if (s.wait) await sleep(s.wait);
    else if (s.waitFor) await page.waitForSelector(s.waitFor, { timeout });
    else if (s.until) await page.waitForFunction(s.until, { timeout: s.ms ?? timeout, polling: 250 });
    else if (s.choose) {
      const [chooser] = await Promise.all([page.waitForFileChooser({ timeout }), page.click(s.choose)]);
      await chooser.accept([s.dir]);
      requests.push({ t: Date.now() - t0, mark: `chose ${path.basename(s.dir)}` });
    } else if (s.click) {
      if (Array.isArray(s.click)) await page.mouse.click(s.click[0], s.click[1]);
      else await page.click(s.click);
    } else if (s.key) {
      if (s.hold) {
        await page.keyboard.down(s.key);
        await sleep(s.hold);
        await page.keyboard.up(s.key);
      } else await page.keyboard.press(s.key);
    } else if (s.down) await page.keyboard.down(s.down);
    else if (s.up) await page.keyboard.up(s.up);
    else if (s.drag) {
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
    else if (s.mark) requests.push({ t: Date.now() - t0, mark: s.mark });
    else if (s.state) {
      const state = await page.evaluate(() => window.__SPACE__.getState());
      fs.writeFileSync(path.join(logDir, `state-${s.state}.json`), JSON.stringify(state, null, 2));
      console.log(`state ${s.state}: layer ${state.layer?.name} ${state.layer?.planetId ?? ""}`);
    } else if (s.shot) {
      const big = path.join(dir, `${s.shot}@${scale}x.png`);
      const small = path.join(dir, `${s.shot}.png`);
      await page.screenshot({ path: big });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", `scale=${w}:-1:flags=lanczos`, small]);
      console.log(big);
    } else if (s.record) {
      const webm = path.join(logDir, `rec-${s.record}.webm`);
      const mp4 = path.join(dir, `${s.record}.mp4`);
      const rec = await page.screencast({ path: webm, scale: recScale });
      const r0 = Date.now();
      for (const d of s.during ?? []) await run(d);
      await sleep(Math.max(0, (s.ms ?? 6000) - (Date.now() - r0)));
      await rec.stop();
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", webm, "-an", "-vf", `fps=30,scale=${w}:${h}:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-crf", "16", "-preset", "slow", "-g", "30", "-movflags", "+faststart", mp4]);
      console.log(mp4);
    } else throw new Error(`unknown step ${JSON.stringify(s)}`);
  };
  for (const s of steps) await run(s);
} finally {
  fs.writeFileSync(path.join(logDir, "requests.json"), JSON.stringify(requests, null, 1));
  await browser.close();
}
