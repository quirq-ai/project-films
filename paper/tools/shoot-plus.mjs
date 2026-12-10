// The Paper film's capture driver: ../scripts/shoot.mjs (same steps, same drag) with what this
// film needs and shoot.mjs cannot do. Run it from the film folder:
//
//   node tools/shoot-plus.mjs <url> '<steps json>' --profile <dir> [--netlog <file>]
//
// Added to shoot.mjs's steps:
//   --profile <dir>                     a browser profile kept between runs (fresh when new)
//   {"record": "n", "ms": 6000, "during": [...], "crop": [x, y, w, h], "width": 1300}
//                                       records with a near-lossless
//                                       encode (shoot.mjs's realtime VP9 at CRF 30 leaves
//                                       ghosts of old frames on a still page), then crops the
//                                       CSS-px box and scales it to `width` (H.264, 30 fps)
//   {"mark": "label"}                   prints ms since the recording began (for timing)
//   {"reload": true}                    reloads the page
//   {"relaunch": true}                  closes the browser and opens the URL again in the
//                                       same profile
//   {"download": "<selector>", "to": "<file>"}   clicks and keeps the file it downloads
//   {"idb": "<file>"}                   reads Paper's IndexedDB record and its localStorage
//                                       fallback (read only) into a JSON file
//   --netlog <file>                     every request the page makes: time, method, URL,
//                                       resource type and request body size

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
const timeout = Number(opt("timeout", "90000"));
const profile = opt("profile", null);
const netlog = opt("netlog", null);
const [url, stepsJson] = args;
if (!url || !stepsJson || !profile) {
  console.error("usage: node tools/shoot-plus.mjs <url> '<steps json>' --profile <dir> [--netlog <file>]");
  process.exit(1);
}
const steps = JSON.parse(stepsJson);
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const dir = path.join(film, "assets/captures");
fs.mkdirSync(dir, { recursive: true });
fs.mkdirSync(profile, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T0 = Date.now();
const net = [];
let recT0 = null;

const launch = () =>
  puppeteer.launch({
    executablePath: chrome(),
    headless: true,
    userDataDir: profile,
    protocolTimeout: timeout * 2,
    args: ["--hide-scrollbars", ...(process.getuid?.() === 0 ? ["--no-sandbox"] : [])],
  });
const open = async (browser) => {
  const page = await browser.newPage();
  page.setDefaultTimeout(timeout);
  page.on("console", (m) => m.type() === "error" && console.log(`  page error: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => console.log(`  page exception: ${String(e.message).slice(0, 200)}`));
  page.on("request", (r) => net.push({ t: Date.now() - T0, method: r.method(), url: r.url(), type: r.resourceType(), body: (r.postData() || "").length }));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout });
  return page;
};

let browser = await launch();
let page = await open(browser);
try {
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
      // exactly shoot.mjs's drag: one press, a straight run of moves, one release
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
    } else if (s.type) await page.keyboard.type(s.type, { delay: s.delay ?? 40 });
    else if (s.shot) {
      const big = path.join(dir, `${s.shot}@${scale}x.png`);
      const small = path.join(dir, `${s.shot}.png`);
      await page.screenshot({ path: big });
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", `scale=${w}:-1:flags=lanczos`, small]);
      console.log(`${((Date.now() - T0) / 1000).toFixed(1)}s ${big}`);
    } else if (s.mark) console.log(`  mark ${s.mark}: ${recT0 ? Date.now() - recT0 : "-"} ms into the recording`);
    else if (s.reload) {
      await page.reload({ waitUntil: "domcontentloaded" });
      console.log(`  reloaded at ${((Date.now() - T0) / 1000).toFixed(1)}s`);
    } else if (s.relaunch) {
      await browser.close();
      console.log(`  browser closed at ${((Date.now() - T0) / 1000).toFixed(1)}s; opening the same profile again`);
      browser = await launch();
      page = await open(browser);
    } else if (s.download) {
      const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "dl-"));
      const cdp = await page.createCDPSession();
      await cdp.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: tmp });
      await page.click(s.download);
      let f = null;
      for (let i = 0; i < 100 && !f; i++) {
        await sleep(100);
        f = fs.readdirSync(tmp).find((x) => !x.endsWith(".crdownload"));
      }
      if (!f) throw new Error("no download arrived");
      fs.mkdirSync(path.dirname(s.to), { recursive: true });
      fs.copyFileSync(path.join(tmp, f), s.to);
      console.log(`  downloaded ${f} (${fs.statSync(s.to).size} bytes) -> ${s.to}`);
    } else if (s.idb) {
      const data = await page.evaluate(async () => {
        const db = await new Promise((res, rej) => {
          const q = indexedDB.open("paper-notes");
          q.onsuccess = () => res(q.result);
          q.onerror = () => rej(q.error);
        });
        const stores = [...db.objectStoreNames];
        const rec = await new Promise((res, rej) => {
          const tx = db.transaction("notebooks", "readonly");
          const g = tx.objectStore("notebooks").get("main");
          const keys = tx.objectStore("notebooks").getAllKeys();
          tx.oncomplete = () => res({ value: g.result, keys: keys.result });
          tx.onerror = () => rej(tx.error);
        });
        db.close();
        const dbs = indexedDB.databases ? await indexedDB.databases() : null;
        return { databases: dbs, version: db.version, stores, keys: rec.keys, main: rec.value, localStorageKeys: Object.keys(localStorage), fallback: localStorage.getItem("paper-notes-v1") };
      });
      fs.mkdirSync(path.dirname(s.idb), { recursive: true });
      fs.writeFileSync(s.idb, JSON.stringify(data, null, 2));
      console.log(`  IndexedDB read -> ${s.idb}`);
    } else if (s.record) {
      const webm = path.join(os.tmpdir(), `shoot-${process.pid}-${s.record}.webm`);
      const mp4 = path.join(dir, `${s.record}.mp4`);
      const rec = await page.screencast({ path: webm, scale: 1, quality: 2 });
      recT0 = Date.now();
      for (const d of s.during ?? []) await run(d);
      await sleep(Math.max(0, (s.ms ?? 6000) - (Date.now() - recT0)));
      await rec.stop();
      recT0 = null;
      // Chrome's screencast frames come at the CSS size (1600 x 1000), whatever the device scale
      const ws = Number(execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width", "-of", "csv=p=0", webm], { encoding: "utf8" }).trim()) / w;
      const [cx, cy, cw, ch] = (s.crop ?? [0, 0, w, h]).map((v) => Math.round(v * ws));
      const ow = s.width ?? w;
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", webm, "-an", "-vf", `fps=30,crop=${cw}:${ch}:${cx}:${cy},scale=${ow}:-2:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-crf", "14", "-preset", "slow", "-g", "30", "-movflags", "+faststart", mp4]);
      fs.rmSync(webm, { force: true });
      console.log(`${((Date.now() - T0) / 1000).toFixed(1)}s ${mp4}`);
    } else throw new Error(`unknown step ${JSON.stringify(s)}`);
  };
  for (const s of steps) await run(s);
} finally {
  await browser.close();
  if (netlog) {
    fs.mkdirSync(path.dirname(netlog), { recursive: true });
    fs.writeFileSync(netlog, JSON.stringify(net, null, 1));
    console.log(`  ${net.length} requests -> ${netlog}`);
  }
}
