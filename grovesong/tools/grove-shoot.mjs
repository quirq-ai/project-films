// Captures the live Grovesong app for this film: ../scripts/shoot.mjs with the same Chrome flags
// (GPU on, real time), plus steps that click a tree by its id and a log of when each action
// happened inside each recording, so the film can place the app's own notes under them.
//
//   node tools/grove-shoot.mjs <url> <steps.json> [--size 1280x800] [--scale 1] [--log name]
//
// The url should carry ?capture: the app then exposes window.grovesong (its own capture hook:
// world, walker, stage, heard). It is used only to find where a tree is on screen; every
// action is a real mouse click or key press sent through the page.
//
// Extra steps (the rest are shoot.mjs's: wait, waitFor, click, key, drag, move, wheel, type,
// shot, record with during):
//   {"clickTree": 18}                 click tree 18 where it shows on screen (its trunk at 0.45
//                                     of its height, or "at": 0.7 for higher up the crown)
//   {"keyDown": "KeyW"} / {"keyUp": "KeyW"}
//   {"eval": "js"}                    print the result of an expression in the page
//   {"reload": true}                  reload the page (after an eval that set localStorage)
//   {"dump": "name"}                  write every tree's screen position and state to
//                                     tools/out/name.json
//   {"pickTree": {...}}               click a tree chosen on the spot: "pick" tallest, shortest
//                                     or near; optional "region", "note", "exclude", "maxDist",
//                                     "ids" or "notes" (preference lists, first match wins),
//                                     "excludePicked" (skip trees this run already clicked),
//                                     a screen box "box": [x0, y0, x1, y1]. A candidate is
//                                     clicked only if the app's own GPU pick at that pixel
//                                     returns that tree (window.grovesong.stage.pick).
//   {"listen": true}                  start logging every note the app plays (a wrapper that
//                                     records each call to its audio.play and passes it on)
//   {"dpr": 2}                        change the device pixel ratio (for crisp stills)
// Each run writes tools/out/<log>.json: per recording, the actions with their time in ms from
// the recording's first frame, and which tree each click played (read from the heard set).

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
const [w, h] = opt("size", "1280x800").split("x").map(Number);
const scale = Number(opt("scale", "1"));
const logName = opt("log", "run");
const timeout = 120000;
const [url, stepsFile] = args;
const steps = JSON.parse(fs.readFileSync(stepsFile, "utf8"));
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const dir = path.join(film, "assets/captures");
const outDir = path.join(film, "tools/out");
fs.mkdirSync(dir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "grove-shoot-")),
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
const log = { url, size: [w, h], scale, recordings: [], clicks: [] };
let rec = null; // the recording in progress: { name, t0, events }
const stamp = (ev) => {
  const e = { ...ev, ms: rec ? Date.now() - rec.t0 : null, wall: Date.now() };
  if (rec) rec.events.push(e);
  return e;
};

try {
  const page = await browser.newPage();
  page.setDefaultTimeout(timeout);
  page.on("console", (m) => m.type() === "error" && console.log(`  page error: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => console.log(`  page exception: ${String(e.message).slice(0, 200)}`));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout });

  // Screen position of a point on tree `id` (CSS px), and whether it faces the camera.
  const treeAt = (id, at = 0.45) =>
    page.evaluate(
      (id, at) => {
        const g = window.grovesong;
        const t = g.world.trees[id];
        const cam = g.stage.camera;
        const p = [0, 1, 2].map((i) => t.base[i] + t.dir[i] * t.height * at);
        const c = cam.getPosition();
        const v = c.clone().set(p[0], p[1], p[2]);
        const out = c.clone();
        cam.camera.worldToScreen(v, out);
        const d = [p[0] - c.x, p[1] - c.y, p[2] - c.z];
        const len = Math.hypot(...d);
        const facing = -(d[0] * t.up[0] + d[1] * t.up[1] + d[2] * t.up[2]) / len;
        const f = cam.forward;
        const ahead = (d[0] * f.x + d[1] * f.y + d[2] * f.z) / len;
        return { id, x: out.x, y: out.y, dist: len, facing, ahead, region: t.regionName, voice: t.voice.id, note: t.note.name, height: t.height };
      },
      id,
      at,
    );
  const heard = () => page.evaluate(() => [...window.grovesong.heard]);

  const run = async (s) => {
    if (s.wait) await sleep(s.wait);
    else if (s.waitFor) await page.waitForSelector(s.waitFor, { timeout });
    else if (s.click) {
      if (Array.isArray(s.click)) await page.mouse.click(s.click[0], s.click[1]);
      else await page.click(s.click);
      stamp({ type: "click", target: s.click });
    } else if (s.clickTree !== undefined) {
      const before = new Set(await heard());
      const p = await treeAt(s.clickTree, s.at ?? 0.45);
      const ev = stamp({ type: "clickTree", tree: s.clickTree, x: +p.x.toFixed(1), y: +p.y.toFixed(1), note: p.note, voice: p.voice, region: p.region });
      await page.mouse.click(p.x, p.y);
      await sleep(250);
      const now = await heard();
      ev.played = now.filter((x) => !before.has(x));
      ev.heardCount = now.length;
      log.clicks.push(ev);
      console.log(`  clickTree ${s.clickTree} (${p.region} ${p.note} ${p.voice}) at ${p.x.toFixed(0)},${p.y.toFixed(0)} -> new ${JSON.stringify(ev.played)} heard ${now.length}`);
    } else if (s.key) {
      if (s.hold) {
        stamp({ type: "keydown", key: s.key });
        await page.keyboard.down(s.key);
        await sleep(s.hold);
        await page.keyboard.up(s.key);
        stamp({ type: "keyup", key: s.key });
      } else {
        await page.keyboard.press(s.key);
        stamp({ type: "key", key: s.key });
      }
    } else if (s.keyDown) {
      await page.keyboard.down(s.keyDown);
      stamp({ type: "keydown", key: s.keyDown });
    } else if (s.keyUp) {
      await page.keyboard.up(s.keyUp);
      stamp({ type: "keyup", key: s.keyUp });
    } else if (s.drag) {
      const [[x1, y1], [x2, y2]] = s.drag;
      // time-based: each step lands at its share of the duration, however slow a move is
      const ms = s.ms ?? 500;
      const n = s.steps ?? Math.max(8, Math.round(ms / 16));
      stamp({ type: "drag", from: [x1, y1], to: [x2, y2], dur: ms });
      await page.mouse.move(x1, y1);
      await page.mouse.down();
      const t0 = Date.now();
      for (let i = 1; i <= n; i++) {
        const k = Math.min(1, (Date.now() - t0) / ms);
        await page.mouse.move(x1 + (x2 - x1) * k, y1 + (y2 - y1) * k);
        const next = t0 + (ms * i) / n;
        if (Date.now() < next) await sleep(next - Date.now());
      }
      await page.mouse.move(x2, y2);
      await page.mouse.up();
    } else if (s.move) await page.mouse.move(s.move[0], s.move[1]);
    else if (s.wheel) {
      if (s.at) await page.mouse.move(s.at[0], s.at[1]);
      await page.mouse.wheel({ deltaY: s.wheel });
      stamp({ type: "wheel", dy: s.wheel });
    } else if (s.type) await page.keyboard.type(s.type, { delay: 40 });
    else if (s.eval) console.log(`  eval: ${JSON.stringify(await page.evaluate(s.eval))}`);
    else if (s.reload) {
      stamp({ type: "reload" });
      await page.reload({ waitUntil: "load", timeout: 120000 });
    }
    else if (s.dump) {
      const n = await page.evaluate(() => window.grovesong.world.trees.length);
      const rows = [];
      for (let i = 0; i < n; i++) rows.push(await treeAt(i, s.at ?? 0.45));
      const state = await page.evaluate(() => ({ mode: window.grovesong.walker.mode, up: window.grovesong.walker.up, fwd: window.grovesong.walker.fwd, heard: [...window.grovesong.heard] }));
      fs.writeFileSync(path.join(outDir, `${s.dump}.json`), JSON.stringify({ state, trees: rows }, null, 1));
      console.log(`  dump ${s.dump}: ${rows.length} trees, mode ${state.mode}`);
    } else if (s.pickTree) {
      const o = { ...s.pickTree };
      if (o.excludePicked) o.exclude = [...(o.exclude ?? []), ...log.clicks.map((c) => c.tree)];
      const c = await page.evaluate(async (o) => {
        const g = window.grovesong;
        const cam = g.stage.camera;
        const c = cam.getPosition();
        const f = cam.forward;
        const [x0, y0, x1, y1] = o.box ?? [60, 90, innerWidth - 60, innerHeight - 120];
        const cands = [];
        for (const t of g.world.trees) {
          if (o.region && t.regionName !== o.region) continue;
          if (o.note && t.note.name !== o.note) continue;
          if (o.notes && !o.notes.includes(t.note.name)) continue;
          if (o.ids && !o.ids.includes(t.id)) continue;
          if (o.exclude?.includes(t.id)) continue;
          for (const at of o.ats ?? [0.5, 0.35, 0.65, 0.8]) {
            const p = [0, 1, 2].map((i) => t.base[i] + t.dir[i] * t.height * at);
            const d = [p[0] - c.x, p[1] - c.y, p[2] - c.z];
            const dist = Math.hypot(...d);
            if ((d[0] * f.x + d[1] * f.y + d[2] * f.z) / dist < 0.2) continue;
            if (o.maxDist && dist > o.maxDist) continue;
            const v = c.clone().set(p[0], p[1], p[2]);
            const out = c.clone();
            cam.camera.worldToScreen(v, out);
            if (out.x < x0 || out.x > x1 || out.y < y0 || out.y > y1) continue;
            cands.push({ id: t.id, at, x: out.x, y: out.y, dist, height: t.height, note: t.note.name, voice: t.voice.id, region: t.regionName });
          }
        }
        const key = { tallest: (a, b) => b.height - a.height, shortest: (a, b) => a.height - b.height, near: (a, b) => a.dist - b.dist }[o.pick ?? "near"];
        cands.sort(key);
        if (o.ids) cands.sort((a, b) => o.ids.indexOf(a.id) - o.ids.indexOf(b.id));
        if (o.notes) cands.sort((a, b) => o.notes.indexOf(a.note) - o.notes.indexOf(b.note));
        for (const k of cands.slice(0, 60)) {
          const wp = await g.stage.pick(k.x, k.y);
          const tt = wp && g.world.treeAtPoint(wp);
          if (tt && tt.id === k.id) return k;
        }
        return null;
      }, o);
      if (!c) throw new Error(`pickTree found no clickable tree for ${JSON.stringify(o)}`);
      const ev = stamp({ type: "clickTree", tree: c.id, x: +c.x.toFixed(1), y: +c.y.toFixed(1), note: c.note, voice: c.voice, region: c.region, height: c.height });
      await page.mouse.click(c.x, c.y);
      log.clicks.push(ev);
      console.log(`  pickTree ${JSON.stringify(o)} -> ${c.id} (${c.region} ${c.note} ${c.voice} h${c.height}) at ${c.x.toFixed(0)},${c.y.toFixed(0)}`);
    } else if (s.listen) {
      await page.evaluate(() => {
        const g = window.grovesong;
        window.__notes = [];
        const orig = g.audio.play.bind(g.audio);
        g.audio.play = (tree, o = {}) => {
          const ctx = g.audio.ctx;
          window.__notes.push({ id: tree.id, note: tree.note.name, freq: tree.note.freq, voice: tree.voice.id, region: tree.regionName, velocity: o.velocity ?? 1, spatial: o.spatial ?? true, at: o.at ?? null, ctxNow: ctx ? ctx.currentTime : null, ctxState: ctx ? ctx.state : null, wall: performance.timeOrigin + performance.now() });
          return orig(tree, o);
        };
      });
      console.log("  listening to audio.play");
    } else if (s.dpr) {
      await page.setViewport({ width: w, height: h, deviceScaleFactor: s.dpr });
      await sleep(s.settle ?? 1500);
    } else if (s.shot) {
      const dpr = page.viewport().deviceScaleFactor;
      const big = path.join(dir, `${s.shot}@${dpr}x.png`);
      const small = path.join(dir, `${s.shot}.png`);
      await page.screenshot({ path: big });
      if (dpr !== 1) execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", `scale=${w}:-1:flags=lanczos`, small]);
      stamp({ type: "shot", name: s.shot });
      console.log(big);
    } else if (s.record) {
      const webm = path.join(os.tmpdir(), `grove-shoot-${process.pid}-${s.record}.webm`);
      const mp4 = path.join(dir, `${s.record}.mp4`);
      const r = await page.screencast({ path: webm, scale: 1 / scale });
      rec = { name: s.record, t0: Date.now(), events: [] };
      rec.wall0 = rec.t0;
      for (const d of s.during ?? []) await run(d);
      await sleep(Math.max(0, (s.ms ?? 6000) - (Date.now() - rec.t0)));
      await r.stop();
      rec.ms = Date.now() - rec.t0;
      log.recordings.push(rec);
      rec = null;
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", webm, "-an", "-vf", `fps=30,scale=${w}:${h}:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-crf", "16", "-preset", "slow", "-g", "30", "-movflags", "+faststart", mp4]);
      fs.rmSync(webm, { force: true });
      console.log(mp4);
    } else throw new Error(`unknown step ${JSON.stringify(s)}`);
  };
  for (const s of steps) await run(s);
} finally {
  try {
    const pages = await browser.pages();
    log.notes = await pages[pages.length - 1].evaluate(() => window.__notes ?? []);
  } catch (e) {
    console.log(`  no notes: ${e.message}`);
  }
  fs.writeFileSync(path.join(outDir, `${logName}.json`), JSON.stringify(log, null, 1));
  await browser.close();
}
