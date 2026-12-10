// Renders the film's tree notes with Grovesong's own audio code, offline, in headless Chrome.
//
//   node tools/notes.mjs <served index-*.js> [capture log.json ...]
//
// The live app makes every note in the browser with Web Audio: nine voice functions
// (oscillators, noise and plucked-string buffers), a reverb built from noise, a compressor.
// This script cuts that code, unchanged, out of the bundle the app serves (from the instrument
// list `ww=[{id:\`bells\`...` to `var fT=`), loads it into a blank page, swaps the browser's
// AudioContext for an OfflineAudioContext while the app's own audio engine (its class `Rw`)
// sets up, and calls the engine's own play() for each note, with no 3D panner (spatial: false,
// as the app does for a tree clicked on its map) and the app's drone left off. Math.random is
// seeded so a re-run makes the same files.
//
// Which notes: the ones the app played during the capture session (tools/out/session.json,
// logged by tools/grove-shoot.mjs from the app's audio.play calls), timed from each
// recording's first frame; plus two short sequences of real trees for the plates (below).
// Writes assets/audio/sfx/grove-<name>.mp3 (all files share one gain, so their levels relative
// to each other are the app's) and tools/out/notes.json (what each file holds and when).
//
// Two edits for the film (src/scenes/_clips.mjs, handover()): the composer recording keeps
// only its notes before the D4 where the close's recording of the same melody takes over,
// and the close's file fades out over the film's last seconds and stops at its end.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

const film = process.cwd();
const { timing } = await import(pathToFileURL(path.join(film, "src/film.mjs")).href);
const { handover } = await import(pathToFileURL(path.join(film, "src/scenes/_clips.mjs")).href);
const { segs, total } = timing();
const HAND = handover(segs, total);
const bundleFile = process.argv[2];
if (!bundleFile) {
  console.error("usage: node tools/notes.mjs <served index-*.js>");
  process.exit(1);
}
const bundle = fs.readFileSync(bundleFile, "utf8");
const a = bundle.indexOf("ww=[{id:`bells`");
const b = bundle.indexOf("var fT=", a);
if (a < 0 || b < 0) throw new Error("the bundle no longer has the instrument list or the world code where expected");
const CODE = "var " + bundle.slice(a, b);
const EXPORTS = "return { ww, Rw, Iw, Jw, dT, rT, Hw, uT, cT };";

// The world, built by the app's own code in Node: which tree sings which note.
const app = new Function(CODE + "\n" + EXPORTS)();
const world = app.dT({ start: app.rT(app.Hw.lat, app.Hw.lon) });
const region = (name) => world.regions.find((r) => r.name === name);
const byHeight = (r) => r.trees.slice().sort((x, y) => y.height - x.height);
const tree = (id) => world.trees[id];
const noteOf = (t, time, velocity = 1) => ({ id: t.id, voice: t.voice.id, freq: t.note.freq, note: t.note.name, region: t.regionName, t: +time.toFixed(4), velocity });

// ------------------------------------------------------------------ the groups to render
// The capture logs (tools/grove-shoot.mjs --log). A later log's recording replaces an earlier
// one of the same name (the close was shot again on its own).
const logFiles = process.argv.slice(3);
if (!logFiles.length) logFiles.push(path.join(film, "tools/out/session.json"));
const byName = new Map();
for (const f of logFiles) {
  const log = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const rec of log.recordings) byName.set(rec.name, { rec, notes: log.notes ?? [], log: path.relative(film, f) });
}
const groups = [];
for (const { rec, notes: logged, log } of byName.values()) {
  const notes = logged
    .filter((n) => n.wall >= rec.t0 - 50 && n.wall <= rec.t0 + rec.ms + 50)
    .map((n) => {
      // when the note sounds: a click plays at once (the app adds 5 ms); the composer
      // schedules each note ahead on the audio clock (at)
      const sound = n.at == null ? n.wall + 5 : n.wall + (n.at - n.ctxNow) * 1000;
      return noteOf(tree(n.id), (sound - rec.t0) / 1000, n.velocity);
    });
  if (!notes.length) continue;
  const g = { name: rec.name, from: "recording", recording: rec.name, log, notes };
  if (rec.name === "compose") {
    g.notes = notes.filter((n) => n.t <= HAND.keepUntil);
    g.about = `the composer recording up to ${HAND.keepUntil} s, before the close's recording of the same melody takes over`;
  }
  groups.push(g);
}
// The nine instruments, each on its region's D4 (the 8th-tallest tree in every region), one
// after another, as clicking those nine trees on the map would play them.
const ORDER = ["Bell Hollow", "Handpan Heath", "Glass Glade", "Kalimba Copse", "Harp Hill", "Marimba Wood", "Koto Grove", "Choir Crest", "Flute Fen"];
const NINE_GAP = 0.62;
groups.push({
  name: "nine",
  from: "sequence",
  about: "each region's D4 tree, in the app's instrument order, 0.62 s apart",
  notes: ORDER.map((r, i) => noteOf(byHeight(region(r))[7], i * NINE_GAP)),
});
// One region from its tallest tree down: the first eleven trees of Bell Hollow, A2 up to A4,
// as the composer plays a melody at 180 bpm (its fastest setting), velocity 0.85.
const RUN_BPM = 180;
groups.push({
  name: "run",
  from: "sequence",
  about: "Bell Hollow's eleven tallest trees, tallest first, as the composer plays them at 180 bpm",
  notes: byHeight(region("Bell Hollow")).slice(0, 11).map((t, i) => noteOf(t, (i * 60) / RUN_BPM, 0.85)),
});

// ------------------------------------------------------------------ render in Chrome
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const SR = 48000;
const TAIL = 5.5; // the reverb is 4.2 s; the longest voices ring about as long
const browser = await puppeteer.launch({ executablePath: chrome(), headless: true, args: ["--autoplay-policy=no-user-gesture-required"] });
fs.mkdirSync(path.join(film, ".hyperframes"), { recursive: true });
const tmp = fs.mkdtempSync(path.join(film, ".hyperframes", "grove-notes-"));
const rendered = [];
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.log(`  page exception: ${e.message}`));
  await page.goto("about:blank");
  await page.addScriptTag({
    content: `window.__grove = (function () { ${CODE}\n${EXPORTS} })();
window.__render = async function (notes, dur, seed) {
  let s = seed >>> 0;
  Math.random = function () { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const ctx = new OfflineAudioContext(2, Math.ceil(${SR} * dur), ${SR});
  const engine = new window.__grove.Rw();
  engine.droneOn = false;
  const RealAC = window.AudioContext;
  window.AudioContext = function () { return ctx; };
  try { await engine.init(); } catch (e) { /* resume() on an offline context that has not started */ }
  window.AudioContext = RealAC;
  engine.release = function () {};
  for (const n of notes) engine.play({ center: [0, 0, 0], voice: { id: n.voice }, note: { freq: n.freq } }, { spatial: false, velocity: n.velocity, at: n.t });
  const buf = await ctx.startRendering();
  const out = new Float32Array(buf.length * 2);
  const L = buf.getChannelData(0), R = buf.getChannelData(1);
  for (let i = 0; i < buf.length; i++) { out[i * 2] = L[i]; out[i * 2 + 1] = R[i]; }
  let bin = ""; const bytes = new Uint8Array(out.buffer);
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
};`,
  });
  for (const [gi, g] of groups.entries()) {
    // render from the first note, so the file starts with it
    const first = Math.min(...g.notes.map((n) => n.t));
    const local = g.notes.map((n) => ({ ...n, t: +(n.t - first + 0.02).toFixed(4) }));
    const dur = Math.max(...local.map((n) => n.t)) + TAIL;
    const b64 = await page.evaluate((n, d, s) => window.__render(n, d, s), local, dur, 1000 + gi);
    const raw = path.join(tmp, `${g.name}.f32`);
    fs.writeFileSync(raw, Buffer.from(b64, "base64"));
    const pcm = new Float32Array(fs.readFileSync(raw).buffer.slice(0));
    let peak = 0;
    for (const v of pcm) peak = Math.max(peak, Math.abs(v));
    rendered.push({ ...g, raw, peak, first, lead: 0.02, dur });
    console.log(`  ${g.name}: ${g.notes.length} notes, ${dur.toFixed(2)} s, peak ${(20 * Math.log10(peak)).toFixed(1)} dBFS`);
  }
} finally {
  await browser.close();
}

// One gain for every file: the loudest lands at -3 dBFS, the rest keep the app's levels.
const top = Math.max(...rendered.map((r) => r.peak));
const gainDb = -3 - 20 * Math.log10(top);
const sfxDir = path.join(film, "assets/audio/sfx");
const manifest = { made: new Date().toISOString().slice(0, 10), bundle: path.basename(bundleFile), sampleRate: SR, gainDb: +gainDb.toFixed(2), groups: [] };
for (const r of rendered) {
  const out = path.join(sfxDir, `grove-${r.name}.mp3`);
  // apply the gain, cut the tail where it falls below -66 dBFS, and fade the last 0.3 s
  let pcm = new Float32Array(fs.readFileSync(r.raw).buffer.slice(0));
  const g = Math.pow(10, gainDb / 20);
  if (r.name === "close") {
    // the close fades with the film: its first note (0.02 s into the file) sounds at the handover
    const [a, b] = HAND.fade.map((t) => t - (HAND.handoverAt - r.lead));
    const end = Math.min(pcm.length / 2, Math.round(b * SR));
    for (let f = Math.round(a * SR); f < end; f++) {
      const k = Math.max(0, (b * SR - f) / ((b - a) * SR));
      pcm[f * 2] *= k * k;
      pcm[f * 2 + 1] *= k * k;
    }
    pcm = pcm.slice(0, end * 2);
    r.notes = r.notes.filter((n) => n.t - r.first + r.lead < b);
    r.about = `the close recording, faded out from ${a.toFixed(2)} s to ${b.toFixed(2)} s into the file (the film's last seconds)`;
  }
  let last = 0;
  for (let i = 0; i < pcm.length; i++) {
    pcm[i] *= g;
    if (Math.abs(pcm[i]) > Math.pow(10, -66 / 20)) last = i;
  }
  const frames = Math.min(pcm.length / 2, Math.floor(last / 2) + Math.round(0.1 * SR));
  const fade = Math.round(0.3 * SR);
  for (let f = Math.max(0, frames - fade); f < frames; f++) {
    const k = (frames - f) / fade;
    pcm[f * 2] *= k * k;
    pcm[f * 2 + 1] *= k * k;
  }
  const cut = path.join(tmp, `${r.name}.cut.f32`);
  fs.writeFileSync(cut, Buffer.from(pcm.buffer, 0, frames * 8));
  r.seconds = +(frames / SR).toFixed(3);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "f32le", "-ar", String(SR), "-ac", "2", "-i", cut, "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "192k", out]);
  manifest.groups.push({
    name: r.name,
    file: path.relative(film, out),
    from: r.from,
    recording: r.recording ?? null,
    log: r.log ?? null,
    about: r.about ?? null,
    // seconds into the recording (or sequence) of the file's first note, which sits 0.02 s into the file
    firstNoteAt: +r.first.toFixed(3),
    lead: r.lead,
    seconds: r.seconds,
    notes: r.notes,
  });
}
fs.writeFileSync(path.join(film, "tools/out/notes.json"), JSON.stringify(manifest, null, 1));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`wrote ${rendered.length} files to assets/audio/sfx/grove-*.mp3 at ${gainDb.toFixed(1)} dB, and tools/out/notes.json`);
