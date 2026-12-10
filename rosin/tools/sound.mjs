// Renders the film's violin notes with Rosin's own audio code, offline, in headless Chrome.
//
//   node tools/sound.mjs .src/site/assets/index-CZEuN3nf.js
//
// The live app makes every note in the browser with Web Audio (its info card: "Sound is
// synthesised in your browser"). This script cuts that code, unchanged, out of the bundle the
// app serves (from the string table `var e=[{id:\`G\`...` to `var S=\`2.24.2\``, which holds
// the synth class `y` and its noise and reverb helpers), loads it into a blank page, swaps the
// browser's AudioContext for an OfflineAudioContext while the synth's own start() builds its
// graph, and replays the calls the app made during the capture sessions (noteOn, noteOff,
// trill, ensembleNote, each with the synth's mode at the time), logged by tools/shoot.mjs.
// Math.random is seeded so a re-run makes the same files.
//
// When a call sounds, in clip time: a touch plays at once, at the moment of the call
// (performance.now() minus the recording's first frame); Auto books notes ahead on the audio
// clock (`at`), and those keep the app's own schedule exactly, placed with one offset per
// recording (the median of wall time minus audio time over its calls). The app's stopAll and
// stopEnsemble (when Auto stops) fall outside every window kept here.
//
// Which calls: the groups in src/scenes/_clips.mjs (soundGroups), each a window of one
// recording. Writes assets/audio/sfx/rosin-<name>.mp3 (one gain for all files, so their levels
// relative to each other are the app's) and tools/out/sound.json (what each file holds, its
// solo notes in clip time for the HUD counter, and where it starts).

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

const film = process.cwd();
const { timing } = await import(pathToFileURL(path.join(film, "src/film.mjs")).href);
const { CLIP, soundGroups } = await import(pathToFileURL(path.join(film, "src/scenes/_clips.mjs")).href);
const { segs } = timing();
const bundleFile = process.argv[2];
if (!bundleFile) {
  console.error("usage: node tools/sound.mjs <served index-*.js>");
  process.exit(1);
}
const bundle = fs.readFileSync(bundleFile, "utf8");
const a = bundle.indexOf("var e=[{id:`G`");
const b = bundle.indexOf("var S=`2.24.2`", a);
if (a < 0 || b < 0) throw new Error("the bundle no longer has the string table or the synth where expected");
const CODE = bundle.slice(a, b);
const EXPORTS = "return { e, y, s };";

// ------------------------------------------------------------------ the calls, in clip time
const logs = new Map();
const readLog = (f) => {
  if (!logs.has(f)) logs.set(f, JSON.parse(fs.readFileSync(path.join(film, f), "utf8")));
  return logs.get(f);
};
const SOUNDING = new Set(["noteOn", "noteOff", "trill", "ensembleNote"]);
/** The ctx time a call acts at, if it was booked ahead. */
const bookedAt = (c) => {
  if (c.fn === "noteOn") return c.args[2]?.at ?? null;
  if (c.fn === "noteOff") return c.args[1]?.at ?? null;
  if (c.fn === "trill") return c.args[3] ?? null;
  if (c.fn === "ensembleNote") return c.args[2] ?? null;
  return null;
};
function callsOf(clip) {
  const log = readLog(clip.log);
  const rec = log.recordings.find((r) => r.name === clip.rec);
  if (!rec) throw new Error(`no recording ${clip.rec} in ${clip.log}`);
  const t0 = rec.t0.wall;
  const inRec = log.calls.filter((c) => c.wall >= rec.before.wall && c.wall <= rec.t1.wall + 400);
  const booked = inRec.filter((c) => bookedAt(c) != null);
  const offs = booked.map((c) => (c.wall - t0) / 1000 - c.ctxNow).sort((x, y) => x - y);
  const off = offs.length ? offs[Math.floor(offs.length / 2)] : 0;
  return inRec
    .filter((c) => SOUNDING.has(c.fn))
    .map((c, i) => {
      const at = bookedAt(c);
      return { ...c, i, t: at != null ? at + off : (c.wall - t0) / 1000 };
    });
}

const groups = soundGroups(segs).map((g) => {
  const clip = CLIP[g.clip];
  // `lead`: also replay the calls this many seconds before the window, for a note already
  // sounding when the window opens (the render starts there and that part is cut off)
  const calls = callsOf(clip).filter((c) => c.t >= g.from - (g.lead ?? 0) && c.t < g.to);
  const notes = calls.filter((c) => c.fn === "noteOn" && c.t >= g.from).map((c) => ({ t: +c.t.toFixed(4), string: c.args[0], midi: c.args[1], mode: c.mode }));
  const parts = {};
  for (const c of calls) if (c.fn === "ensembleNote") parts[c.args[0]] = (parts[c.args[0]] ?? 0) + 1;
  return { ...g, calls, notes, parts };
});

// ------------------------------------------------------------------ render in Chrome
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const SR = 48000;
const TAIL = 3.2; // the reverb is 2.6 s
const browser = await puppeteer.launch({ executablePath: chrome(), headless: true, args: ["--autoplay-policy=no-user-gesture-required"] });
fs.mkdirSync(path.join(film, ".hyperframes"), { recursive: true });
const tmp = fs.mkdtempSync(path.join(film, ".hyperframes", "rosin-sound-"));
const rendered = [];
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.log(`  page exception: ${e.message}`));
  await page.goto("about:blank");
  await page.addScriptTag({
    content: `window.__rosin = (function () { ${CODE}\n${EXPORTS} })();
window.__render = async function (calls, dur, seed) {
  let s = seed >>> 0;
  Math.random = function () { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const ctx = new OfflineAudioContext(2, Math.ceil(${SR} * dur), ${SR});
  const synth = new window.__rosin.y();
  const RealAC = window.AudioContext;
  window.AudioContext = function () { return ctx; };
  try { await synth.start(); } catch (e) { /* resume() on an offline context that has not started */ }
  window.AudioContext = RealAC;
  for (const c of calls) {
    synth.mode = c.mode;
    const a = c.args;
    if (c.fn === "noteOn") synth.noteOn(a[0], a[1], { ...(a[2] || {}), at: c.r });
    else if (c.fn === "noteOff") synth.noteOff(a[0], { at: c.r });
    else if (c.fn === "trill") synth.trill(a[0], a[1], a[2], c.r, a[4]);
    else if (c.fn === "ensembleNote") synth.ensembleNote(a[0], a[1], c.r, a[3], a[4], a[5]);
  }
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
    // the file starts at the group's `from` (clip time); calls are replayed in the order the app made them
    const calls = g.calls
      .slice()
      .sort((x, y) => x.wall - y.wall || x.i - y.i)
      .map((c) => ({ fn: c.fn, mode: c.mode, args: c.args, r: +(c.t - (g.from - (g.lead ?? 0))).toFixed(5) }));
    // long enough for the last call's ring and reverb, and for the whole window when it is faded
    const lead = g.lead ?? 0;
    const dur = Math.min(g.to - g.from + lead + TAIL, Math.max(Math.max(...calls.map((c) => c.r)) + TAIL, g.fade ? g.to - g.from + lead : 0));
    const b64 = await page.evaluate((c, d, s) => window.__render(c, d, s), calls, dur, 2000 + gi);
    const raw = path.join(tmp, `${g.name}.f32`);
    const all = Buffer.from(b64, "base64");
    // drop the lead: the file starts at the window's `from`
    fs.writeFileSync(raw, all.subarray(Math.round(lead * SR) * 8));
    const pcm = new Float32Array(fs.readFileSync(raw).buffer.slice(0));
    let peak = 0;
    for (const v of pcm) peak = Math.max(peak, Math.abs(v));
    rendered.push({ ...g, raw, peak, dur });
    console.log(`  ${g.name}: ${g.notes.length} solo notes, ${Object.values(g.parts).reduce((x, y) => x + y, 0)} orchestra notes, ${(dur - lead).toFixed(2)} s, peak ${(20 * Math.log10(peak)).toFixed(1)} dBFS`);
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
  const out = path.join(sfxDir, `rosin-${r.name}.mp3`);
  const pcm = new Float32Array(fs.readFileSync(r.raw).buffer.slice(0));
  const g = Math.pow(10, gainDb / 20);
  let frames = pcm.length / 2;
  if (r.fade) {
    // fade out over the window's last `fade` seconds and stop at its end
    const b = Math.min(frames, Math.round((r.to - r.from) * SR));
    const a = Math.max(0, b - Math.round(r.fade * SR));
    for (let f = a; f < b; f++) {
      const k = (b - f) / (b - a);
      pcm[f * 2] *= k * k;
      pcm[f * 2 + 1] *= k * k;
    }
    frames = b;
  }
  let last = 0;
  for (let i = 0; i < frames * 2; i++) {
    pcm[i] *= g;
    if (Math.abs(pcm[i]) > Math.pow(10, -66 / 20)) last = i;
  }
  frames = Math.min(frames, Math.floor(last / 2) + Math.round(0.1 * SR));
  const tail = Math.round(0.25 * SR);
  for (let f = Math.max(0, frames - tail); f < frames; f++) {
    const k = (frames - f) / tail;
    pcm[f * 2] *= k;
    pcm[f * 2 + 1] *= k;
  }
  const cut = path.join(tmp, `${r.name}.cut.f32`);
  fs.writeFileSync(cut, Buffer.from(pcm.buffer, 0, frames * 8));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "f32le", "-ar", String(SR), "-ac", "2", "-i", cut, "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "192k", out]);
  manifest.groups.push({
    name: r.name,
    file: path.relative(film, out),
    clip: r.clip,
    about: r.about,
    from: r.from,
    to: +r.to.toFixed(3),
    fade: r.fade ?? null,
    seconds: +(frames / SR).toFixed(3),
    soloNotes: r.notes,
    orchestraNotes: r.parts,
    calls: r.calls.length,
  });
}
fs.mkdirSync(path.join(film, "tools/out"), { recursive: true });
fs.writeFileSync(path.join(film, "tools/out/sound.json"), JSON.stringify(manifest, null, 1) + "\n");
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`gain ${gainDb.toFixed(2)} dB; wrote ${rendered.length} files and tools/out/sound.json`);
