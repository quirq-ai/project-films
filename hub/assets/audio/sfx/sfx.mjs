// Sound marks for the film. The eight marks of the Innernet field guide film ship ready in this
// folder (<name>.mp3): cut, tuned and levelled to a -6 dBFS peak, the bell on A to sit in the
// score's key. Nothing is fetched.
//
//   node assets/audio/sfx/sfx.mjs check              each mark's length and level
//   node assets/audio/sfx/sfx.mjs cut <name> <file>  make a mark from your own local recording
//
// cut trims the recording's leading silence (keeping a few ms of pre roll), cuts it to the
// mark's length with a short fade so nothing clicks, and normalises the sample peak to -6 dBFS.
// The mark's options shape it: `rate` retunes (e.g. 1760 / measuredHz to land a chime on A6),
// `keep` drops a second hit, `gate` trims to the first transient, `flipRight` repairs a take
// whose right channel is polarity inverted. Add a mark only when a scene needs one.

import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../../..");
const SR = 44100;
const PEAK_DB = -6;

// seconds: the mark's length. vol: its default level in the mix (a scene's sfx() can override
// it per cue). The rest are cut options for a replacement recording.
export const MARKS = {
  pencil: { vol: 0.25, seconds: 1.6, fadeIn: 0.05, use: "plate line work drawing on" },
  bell: { vol: 0.4, seconds: 2.5, fade: 0.9, use: "chapter cards" },
  keys: { vol: 0.4, seconds: 1.4, use: "typing a query or a command" },
  whoosh: { vol: 0.3, seconds: 0.7, use: "plate cuts" },
  seal: { vol: 0.45, seconds: 0.9, keep: 0.4, use: "a stamp or seal landing (a promise kept, the close)" },
  page: { vol: 0.25, seconds: 1.0, fadeIn: 0.06, use: "camera pans across the sheet" },
  tick: { vol: 0.35, seconds: 0.25, gate: -15, keep: 0.1, use: "the HUD counter ticking once" },
  lock: { vol: 0.45, seconds: 0.8, use: "the HUD padlock closing (k.lockHud)" },
};

const ff = (args) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { maxBuffer: 1 << 28 });
export const probe = (f) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());

function decode(file, rate = 1) {
  const af = rate === 1 ? [] : ["-af", `asetrate=${(SR * rate).toFixed(2)},aresample=${SR}`];
  const buf = ff(["-i", file, ...af, "-ac", "2", "-ar", String(SR), "-f", "f32le", "-"]);
  return new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
}

export function cut(src, seconds, out, { rate = 1, keep = seconds, fade: fadeOut, fadeIn: fadeInS = 0.002, gate: gateDb = -40, flipRight = false } = {}) {
  const pcm = decode(src, rate);
  if (flipRight) for (let i = 1; i < pcm.length; i += 2) pcm[i] = -pcm[i];
  const frames = pcm.length / 2;
  let peak = 0;
  for (let i = 0; i < pcm.length; i++) peak = Math.max(peak, Math.abs(pcm[i]));
  if (peak === 0) throw new Error(`${src} is silent`);
  // First frame within gateDb of the peak, less 6 ms of pre roll.
  const gate = peak * Math.pow(10, gateDb / 20);
  let first = 0;
  while (first < frames && Math.max(Math.abs(pcm[first * 2]), Math.abs(pcm[first * 2 + 1])) < gate) first++;
  const start = Math.max(0, first - Math.round(0.006 * SR));
  const len = Math.round(seconds * SR);
  const end = Math.round(keep * SR); // content stops here; silence after
  const fade = Math.round((fadeOut ?? Math.min(0.12, keep * 0.2)) * SR);
  const fadeIn = Math.max(1, Math.round(fadeInS * SR));
  const outPcm = new Float32Array(len * 2);
  let outPeak = 0;
  for (let i = 0; i < len; i++) {
    let g = 1;
    if (i < fadeIn) g *= Math.sin((i / fadeIn) * (Math.PI / 2)) ** 2;
    if (i >= end) g = 0;
    else if (i > end - fade) g *= Math.sin(((end - i) / fade) * (Math.PI / 2)) ** 2;
    for (let c = 0; c < 2; c++) {
      const v = (pcm[(start + i) * 2 + c] ?? 0) * g;
      outPcm[i * 2 + c] = v;
      outPeak = Math.max(outPeak, Math.abs(v));
    }
  }
  const gain = Math.pow(10, PEAK_DB / 20) / outPeak;
  for (let i = 0; i < outPcm.length; i++) outPcm[i] *= gain;
  const tmp = out + ".f32";
  fs.writeFileSync(tmp, Buffer.from(outPcm.buffer));
  try {
    ff(["-f", "f32le", "-ar", String(SR), "-ac", "2", "-i", tmp, "-c:a", "libmp3lame", "-b:a", "192k", out]);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
  return { lead: +(start / SR).toFixed(3) };
}

function check() {
  let bad = 0;
  for (const [name, m] of Object.entries(MARKS)) {
    const f = path.join(here, `${name}.mp3`);
    if (!fs.existsSync(f)) {
      console.log(`${name.padEnd(7)} missing`);
      bad++;
      continue;
    }
    const s = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "astats=measure_perchannel=none", "-f", "null", "-"], { encoding: "utf8" }).stderr;
    const peak = Number(s.match(/Peak level dB:\s+(-?[\d.]+)/)?.[1]);
    const d = probe(f);
    const ok = Math.abs(d - m.seconds) < 0.05 && peak > -9 && peak < -3;
    if (!ok) bad++;
    console.log(`${name.padEnd(7)} ${d.toFixed(3)}s  peak ${peak.toFixed(1)} dBFS  ${ok ? "ok" : "check it"}  ${m.use}`);
  }
  process.exitCode = bad ? 1 : 0;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const [cmd = "check", ...rest] = process.argv.slice(2);
  try {
    if (cmd === "check" || cmd === "build") check();
    else if (cmd === "cut") {
      const [name, src] = rest;
      const m = MARKS[name];
      if (!m || !src) throw new Error(`usage: node assets/audio/sfx/sfx.mjs cut <${Object.keys(MARKS).join("|")}> <recording>`);
      const out = path.join(here, `${name}.mp3`);
      const { lead } = cut(src, m.seconds, out, m);
      console.log(`${name} trimmed ${lead}s lead -> ${path.relative(root, out)} ${probe(out).toFixed(3)}s`);
    } else if (cmd === "generate") throw new Error("generate is gone: the marks ship ready in assets/audio/sfx/. Run: node assets/audio/sfx/sfx.mjs check");
    else throw new Error(`unknown command ${cmd}`);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
