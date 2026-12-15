// Music bed for the film, made on this machine from a score in assets/audio/music/library/ (the
// Innernet field guide score ships with the skill). The plan in src/music.mjs names a library
// section for each chunk of the film and pins the chunk's edges to the film's turns.
//
//   node assets/audio/music/bed.mjs plan       print the chunk plan against the current timing
//   node assets/audio/music/bed.mjs build      fit the sections to the timing, write bed.mp3 and audio.json
//   node assets/audio/music/bed.mjs sections   list the library's sections
//   node assets/audio/music/bed.mjs manifest   rewrite assets/audio/audio.json from the files on disk
//
// A chunk's edges are pinned to film events (a chapter card, the first word of a line), read
// from src/film.mjs. "build" fits each section to its chunk: a near fit is time-stretched with
// the pitch kept (0.8x to 1.25x), a section that is too long is cropped (from its start, or
// from its end for swells and the resolve, so the arrival stays), and one that is too short
// loops with long crossfades. The chunks are joined with equal-power crossfades, short where
// the sections follow each other in the score and long where they do not. Then the bed is
// carved under the voice (a gentle dip in the speech band, a soft duck under each line, a lift
// on each card), faded, and set to -20 LUFS integrated. Nothing is fetched: run it after every
// timing change.

import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { timing } from "../../../src/film.mjs";
import * as plan from "../../../src/music.mjs";

const { CHUNKS, CLOSE_IN, TRIMS } = plan;
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../../..");
const LIBRARY = plan.LIBRARY ?? "innernet";
const OUT = path.join(here, "bed.mp3");
const SR = 44100;
const FADE_IN = 1.5;
const FADE_OUT = 3.0;
const TARGET_LUFS = -20;

// Envelope (dB): a soft duck under each spoken line, a lift on each chapter card.
const DUCK = -3.0;
const LIFT = 1.5;
const ATTACK = 0.6; // starts easing down this long before the voice
const RELEASE = 1.2; // eases back up after the line ends

// Fitting.
const STRETCH = [0.8, 1.25]; // time-stretch range with the pitch kept
const STRETCH_SWELL = 0.6; // a swell that must grow may stretch this far before it fails
const XF_NEAR = 0.3; // crossfade between sections that follow each other in the score
const XF_FAR = 1.2; // crossfade between sections that do not
const LOOP_XF = 2.0; // crossfade where a section loops back on itself
const MIN_CHUNK = 2; // shortest chunk, in seconds

export function library() {
  const file = path.join(here, "library", `${LIBRARY}.json`);
  if (!fs.existsSync(file)) throw new Error(`no music library ${path.relative(root, file)}`);
  const lib = JSON.parse(fs.readFileSync(file, "utf8"));
  return { ...lib, audio: path.join(here, "library", lib.file), name: LIBRARY };
}

// A chunk's source span: one section, or a run of sections in score order ["dawn", "resolve"].
function span(lib, from, i) {
  const ids = Array.isArray(from) ? from : [from];
  const order = Object.keys(lib.sections);
  for (const id of ids) if (!lib.sections[id]) throw new Error(`chunk ${i}: no section "${id}" in the ${lib.name} library (sections: ${order.join(", ")})`);
  const [a, b] = [order.indexOf(ids[0]), order.indexOf(ids[ids.length - 1])];
  if (b < a) throw new Error(`chunk ${i}: the range ${ids.join(" to ")} runs backwards in the score`);
  const run = order.slice(a, b + 1).map((id) => lib.sections[id]);
  return { ids: order.slice(a, b + 1), start: run[0].start, end: run[run.length - 1].end, align: run[run.length - 1].align, loop: run.every((s) => s.loop) };
}

// Chunk edges (and trim windows) for the current timing.
export function edges() {
  const { segs, total } = timing();
  const at = ([id, ev, off]) => {
    if (ev === "zero") return off;
    if (ev === "end") return +(total + off).toFixed(3);
    const s = segs.find((x) => x.id === id);
    if (!s) throw new Error(`frame ${id} not in film timing`);
    // Before the voice exists a line is pinned to where it will start.
    const vs = s.voStart ?? s.start + (s.lead ?? 0.45);
    const t = ev === "start" ? s.start : ev === "voStart" ? vs : ev === "voEnd" ? vs + (s.vo?.duration ?? 4) : s.start + s.dur;
    return +(t + off).toFixed(3);
  };
  const ends = CHUNKS.map((c) => (c.to ? at(c.to) : total));
  const bounds = ends.map((e, i) => [i ? ends[i - 1] : 0, e]);
  bounds.forEach(([a, b], i) => {
    if (b - a < MIN_CHUNK) throw new Error(`chunk ${i} (${CHUNKS[i].label}) is ${(b - a).toFixed(2)}s; make it at least ${MIN_CHUNK}s or merge it with a neighbour`);
  });
  const trims = TRIMS.map((x) => ({ ...x, a: at(x.from), b: at(x.to) }));
  const privacy = CLOSE_IN ? { ...CLOSE_IN, a: at(CLOSE_IN.from), b: at(CLOSE_IN.to) } : { hz: 20000, db: 0, ramp: 1, a: -1, b: -1 };
  return { segs, total, bounds, trims, privacy };
}

const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
// 0 outside [a, b], 1 inside, smoothstep ramps of rampIn after a and rampOut before b.
function windowWeight(t, a, b, rampIn, rampOut) {
  if (t < a || t > b) return 0;
  const up = rampIn > 0 ? smooth((t - a) / rampIn) : 1;
  const down = rampOut > 0 ? smooth((b - t) / rampOut) : 1;
  return Math.min(up, down);
}

const ff = (args) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { maxBuffer: 1 << 30 });
const probe = (f) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());

export function ebur128(file) {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128=peak=true", "-f", "null", "-"], { encoding: "utf8" });
  const s = r.stderr;
  return {
    I: Number(s.match(/Integrated loudness:\s+I:\s+(-?[\d.]+) LUFS/)?.[1]),
    LRA: Number(s.match(/Loudness range:\s+LRA:\s+(-?[\d.]+) LU/)?.[1]),
    peak: Number(s.match(/True peak:\s+Peak:\s+(-?[\d.]+) dBFS/)?.[1]),
  };
}

function decode(file) {
  const buf = ff(["-i", file, "-ac", "2", "-ar", String(SR), "-f", "f32le", "-"]);
  return new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
}
function writeF32(pcm, file) {
  const raw = file + ".f32";
  fs.writeFileSync(raw, Buffer.from(pcm.buffer, pcm.byteOffset, pcm.byteLength));
  ff(["-f", "f32le", "-ar", String(SR), "-ac", "2", "-i", raw, "-c:a", "pcm_f32le", file]);
  fs.rmSync(raw);
}

// The score with each section's gain applied (0.5 s smoothstep between sections).
function leveled(lib, tmp) {
  const pcm = decode(lib.audio);
  const secs = Object.values(lib.sections);
  const RAMP = 0.5;
  const gainAt = (t) => {
    const i = secs.findIndex((s) => t < s.end);
    const s = secs[i < 0 ? secs.length - 1 : i];
    const g = s.gain ?? 0;
    const prev = secs[i - 1];
    if (prev && t < s.start + RAMP / 2 && t > s.start - RAMP / 2) {
      const w = smooth((t - (s.start - RAMP / 2)) / RAMP);
      return (prev.gain ?? 0) * (1 - w) + g * w;
    }
    const next = secs[i + 1];
    if (next && t > s.end - RAMP / 2) {
      const w = smooth((t - (s.end - RAMP / 2)) / RAMP);
      return g * (1 - w) + (next.gain ?? 0) * w;
    }
    return g;
  };
  for (let i = 0; i < pcm.length / 2; i++) {
    const g = Math.pow(10, gainAt(i / SR) / 20);
    pcm[i * 2] *= g;
    pcm[i * 2 + 1] *= g;
  }
  const out = path.join(tmp, "score.wav");
  writeF32(pcm, out);
  return out;
}

// How each chunk is fitted: the source window, the stretch, whether it loops, its crossfades.
function fitOne(s, i, target) {
  const len = s.end - s.start;
  const align = CHUNKS[i].align ?? s.align;
  const loop = CHUNKS[i].loop ?? s.loop;
  const r = len / target;
  let how;
  if (r >= STRETCH[0] && r <= STRETCH[1]) how = { kind: Math.abs(r - 1) < 0.005 ? "as is" : "stretch", tempo: r, src: [s.start, s.end] };
  else if (r > STRETCH[1]) how = { kind: "crop", tempo: 1, src: align === "end" ? [s.end - target, s.end] : [s.start, s.start + target] };
  else if (loop) how = { kind: "loop", tempo: 1, src: [s.start, s.end] };
  else if (r >= STRETCH_SWELL) how = { kind: "stretch", tempo: r, src: [s.start, s.end] };
  else throw new Error(`chunk ${i} (${CHUNKS[i].label}): ${s.ids.join("+")} is ${len.toFixed(2)}s and cannot grow to ${target.toFixed(2)}s; use a range ending in it (e.g. ["night", "${s.ids[s.ids.length - 1]}"]) or a section that loops`);
  // Whether the fitted chunk still begins and ends where its section does in the score.
  const whole = how.kind === "as is" || how.kind === "stretch";
  return { ...how, align, keepsStart: whole || align === "start", keepsEnd: whole || align === "end" };
}

export function fitPlan() {
  const lib = library();
  const now = edges();
  const spans = CHUNKS.map((c, i) => span(lib, c.from, i));
  // A join is near (a short crossfade) when the second chunk starts in the score exactly where
  // the first one ends; anywhere else the two are blended over a longer crossfade.
  const rough = spans.map((s, i) => fitOne(s, i, now.bounds[i][1] - now.bounds[i][0]));
  const joins = spans.slice(1).map((s, i) => (Math.abs(spans[i].end - s.start) < 0.05 && rough[i].keepsEnd && rough[i + 1].keepsStart ? XF_NEAR : XF_FAR));
  const fits = spans.map((s, i) => {
    const pre = i > 0 ? joins[i - 1] / 2 : 0;
    const post = i < spans.length - 1 ? joins[i] / 2 : 0;
    const [a, b] = now.bounds[i];
    const target = b - a + pre + post;
    return { i, label: CHUNKS[i].label, ids: s.ids, bounds: now.bounds[i], target, pre, post, ...fitOne(s, i, target) };
  });
  return { lib, now, fits, joins };
}

function assemble(tmp) {
  const { lib, now, fits, joins } = fitPlan();
  const score = leveled(lib, tmp);
  const files = fits.map((f) => {
    const out = path.join(tmp, `c${f.i}.wav`);
    if (f.kind === "loop") {
      const one = path.join(tmp, `s${f.i}.wav`);
      ff(["-ss", String(f.src[0]), "-to", String(f.src[1]), "-i", score, "-ac", "2", "-ar", String(SR), one]);
      const len = f.src[1] - f.src[0];
      const xf = Math.min(LOOP_XF, len / 3);
      const n = Math.ceil((f.target - xf) / (len - xf)) + 1;
      let graph = "";
      let prev = "[0:a]";
      for (let k = 1; k < n; k++) {
        graph += `${prev}[${k}:a]acrossfade=d=${xf.toFixed(3)}:c1=qsin:c2=qsin[l${k}];`;
        prev = `[l${k}]`;
      }
      const looped = path.join(tmp, `l${f.i}.wav`);
      ff([...Array.from({ length: n }, () => ["-i", one]).flat(), "-filter_complex", graph.slice(0, -1), "-map", prev, looped]);
      const total = probe(looped);
      const from = f.align === "end" ? Math.max(0, total - f.target) : 0;
      ff(["-ss", from.toFixed(4), "-t", f.target.toFixed(4), "-i", looped, out]);
    } else {
      const af = f.kind === "stretch" ? ["-af", `atempo=${f.tempo.toFixed(6)}`] : [];
      ff(["-ss", String(Math.max(0, f.src[0])), "-to", String(f.src[1]), "-i", score, ...af, "-ac", "2", "-ar", String(SR), out]);
    }
    return out;
  });
  if (files.length === 1) return { pcm: decode(files[0]), now };
  let graph = "";
  let prev = "[0:a]";
  for (let i = 1; i < files.length; i++) {
    const out = i === files.length - 1 ? "[out]" : `[x${i}]`;
    graph += `${prev}[${i}:a]acrossfade=d=${joins[i - 1]}:c1=qsin:c2=qsin${out};`;
    prev = out;
  }
  const joined = path.join(tmp, "joined.wav");
  ff([...files.flatMap((f) => ["-i", f]), "-filter_complex", graph.slice(0, -1), "-map", "[out]", joined]);
  return { pcm: decode(joined), now };
}

function envelopeDb(segs) {
  const lines = segs.filter((s) => s.vo).map((s) => [s.voStart, s.voStart + s.vo.duration]);
  const cards = segs.filter((s) => s.card).map((s) => [s.start, s.start + s.dur]);
  return (t) => {
    let duck = 0;
    for (const [a, b] of lines) {
      let w = 0;
      if (t >= a && t <= b) w = 1;
      else if (t < a && t > a - ATTACK) w = smooth(1 - (a - t) / ATTACK);
      else if (t > b && t < b + RELEASE) w = smooth(1 - (t - b) / RELEASE);
      duck = Math.max(duck, w);
    }
    let lift = 0;
    for (const [a, b] of cards) {
      if (t > a - 0.8 && t < b + 1.0) {
        const x = t < a ? (t - (a - 0.8)) / 0.8 : t > b ? 1 - (t - b) / 1.0 : 1;
        lift = Math.max(lift, smooth(Math.min(1, Math.max(0, x))));
      }
    }
    return DUCK * duck + LIFT * lift;
  };
}

function build() {
  const tmp = fs.mkdtempSync(path.join(here, ".build-"));
  try {
    const { pcm, now } = assemble(tmp);
    const n = Math.round(now.total * SR);
    const out = new Float32Array(n * 2);
    const env = envelopeDb(now.segs);
    const pv = now.privacy;
    // Two cascaded one-pole low passes per channel, cutoff swept in log space during the
    // close-in beat. Fully open (20 kHz) the pair is effectively transparent.
    const lp = [0, 0, 0, 0];
    const OPEN = 20000;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      let db = env(t);
      for (const x of now.trims) db += x.db * windowWeight(t, x.a, x.b, x.rampIn, x.rampOut);
      const w = windowWeight(t, pv.a, pv.b, pv.ramp, pv.ramp);
      db += pv.db * w;
      let g = Math.pow(10, db / 20);
      if (t < FADE_IN) g *= Math.sin((t / FADE_IN) * (Math.PI / 2)) ** 2;
      const tail = now.total - t;
      if (tail < FADE_OUT) g *= Math.sin((Math.max(0, tail) / FADE_OUT) * (Math.PI / 2)) ** 2;
      const j = i * 2;
      let l = pcm[j] ?? 0;
      let r = pcm[j + 1] ?? 0;
      if (w > 0) {
        const fc = OPEN * Math.pow(pv.hz / OPEN, w);
        const a = 1 - Math.exp((-2 * Math.PI * fc) / SR);
        lp[0] += a * (l - lp[0]);
        lp[1] += a * (lp[0] - lp[1]);
        lp[2] += a * (r - lp[2]);
        lp[3] += a * (lp[2] - lp[3]);
        l = lp[1];
        r = lp[3];
      } else {
        lp[0] = lp[1] = l;
        lp[2] = lp[3] = r;
      }
      out[j] = l * g;
      out[j + 1] = r * g;
    }
    const shaped = path.join(tmp, "shaped.wav");
    writeF32(out, shaped);
    // Speech-band carve: keep the bed low-mid and out of the voice's presence range.
    const carve = ["highpass=f=32:poles=2", "equalizer=f=1200:t=q:w=0.9:g=-2", "equalizer=f=2800:t=q:w=1.1:g=-4", "highshelf=f=7000:g=-2"].join(",");
    const carved = path.join(tmp, "carved.wav");
    ff(["-i", shaped, "-af", carve, "-c:a", "pcm_f32le", carved]);
    // Gain to target, then one correction pass for the encoder's small shift.
    const encode = (gain) => ff(["-i", carved, "-af", `volume=${gain.toFixed(3)}dB`, "-c:a", "libmp3lame", "-b:a", "192k", "-ar", String(SR), OUT]);
    let gain = TARGET_LUFS - ebur128(carved).I;
    encode(gain);
    let f = ebur128(OUT);
    if (Math.abs(f.I - TARGET_LUFS) > 0.05) {
      gain += TARGET_LUFS - f.I;
      encode(gain);
      f = ebur128(OUT);
    }
    const info = { file: path.relative(root, OUT), duration: +probe(OUT).toFixed(3), total: now.total, lufs: f.I, lra: f.LRA, truePeak: f.peak };
    console.log(JSON.stringify(info));
    return info;
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

// audio.json: the bed, the sound marks and a suggested mix, all measured from the files.
async function manifest() {
  const { MARKS } = await import("../sfx/sfx.mjs");
  const { lib, now, fits } = fitPlan();
  const m = ebur128(OUT);
  const rel = (f) => path.relative(root, f);
  const peakRms = (file) => {
    const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "astats=measure_perchannel=none", "-f", "null", "-"], { encoding: "utf8" }).stderr;
    return { peak: Number(r.match(/Peak level dB:\s+(-?[\d.]+)/)?.[1]), rms: Number(r.match(/RMS level dB:\s+(-?[\d.]+)/)?.[1]) };
  };
  const VOL = Object.fromEntries(Object.entries(MARKS).map(([n, mk]) => [n, mk.vol ?? 0.3]));
  const sfx = {};
  for (const [name, mk] of Object.entries(MARKS)) {
    const f = path.join(here, "../sfx", `${name}.mp3`);
    if (!fs.existsSync(f)) continue; // missing: build.mjs skips its cues
    const { peak, rms } = peakRms(f);
    sfx[name] = { file: rel(f), duration: +probe(f).toFixed(3), peak_dbfs: +peak.toFixed(1), rms_db: +rms.toFixed(1), use: mk.use };
  }
  const json = {
    bed: {
      file: rel(OUT),
      duration: +probe(OUT).toFixed(3),
      lufs: m.I,
      true_peak_dbfs: m.peak,
      lra: m.LRA,
      fade_in: FADE_IN,
      fade_out: FADE_OUT,
      source: { library: lib.name, title: lib.title, file: rel(lib.audio), script: rel(fileURLToPath(import.meta.url)) },
      sections: fits.map((f) => ({ name: f.label, from: f.ids.join("+"), fit: f.kind === "stretch" ? `stretch ${f.tempo.toFixed(3)}x` : f.kind, start: f.bounds[0], end: f.bounds[1] })),
      turns: [...now.segs.filter((s) => s.card), now.segs[now.segs.length - 1]].map((s) => ({ at: s.start, frame: s.id, swell: s.card ? "rises through the card, settles as the voice enters" : "the close, then the resolve" })),
      baked: `Already carved: ${DUCK} dB duck under every spoken line (${ATTACK}s in, ${RELEASE}s out), +${LIFT} dB lift across each chapter card, a speech-band dip (-2 dB at 1.2 kHz, -4 dB at 2.8 kHz), ${CLOSE_IN ? `and on the close-in beat a low pass closing to ${CLOSE_IN.hz} Hz with ${CLOSE_IN.db} dB. ` : ""}Play it at a constant volume; do not add a second duck.`,
    },
    sfx,
    mix: {
      vo: 1.0,
      bed: 0.22,
      bed_range: [0.18, 0.25],
      sfx: VOL,
      sfx_range: [0.25, 0.5],
      notes: [
        "Bed at one constant volume: its duck, card lifts and any close-in are baked in.",
        "Sustained marks (pencil, page, whoosh) sit lower than the transients (keys, tick, lock, seal).",
        "Bell on each chapter card start; it is tuned to A, which sits in the score's D major and B minor.",
      ],
    },
  };
  const out = path.join(here, "../audio.json");
  fs.writeFileSync(out, JSON.stringify(json, null, 2) + "\n");
  console.log(`wrote ${rel(out)}`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const cmd = isMain ? process.argv[2] ?? "build" : null;
if (cmd) try {
  if (cmd === "plan") {
    const { fits, now } = fitPlan();
    for (const f of fits) {
      const [a, b] = f.bounds;
      const fit = f.kind === "stretch" ? `stretch ${f.tempo.toFixed(3)}x` : f.kind === "crop" ? `crop to ${f.align === "end" ? "its end" : "its start"}` : f.kind;
      console.log(`${String(f.i).padStart(2)}  ${a.toFixed(3).padStart(8)}  ${b.toFixed(3).padStart(8)}  ${(b - a).toFixed(2).padStart(6)}s  ${f.label.padEnd(24)} ${f.ids.join("+").padEnd(16)} ${fit}`);
    }
    for (const x of now.trims) console.log(`trim ${x.db > 0 ? "+" : ""}${x.db} dB  ${x.a} to ${x.b}`);
    if (CLOSE_IN) console.log(`close-in ${now.privacy.hz} Hz, ${now.privacy.db} dB  ${now.privacy.a} to ${now.privacy.b}`);
    console.log(`total ${now.total}s`);
  } else if (cmd === "sections") {
    const lib = library();
    console.log(`${lib.title}: ${lib.about}`);
    for (const [id, s] of Object.entries(lib.sections)) console.log(`${id.padEnd(9)} ${(s.end - s.start).toFixed(2).padStart(6)}s  ${s.loop ? "loops " : "      "} ${s.use}`);
  } else if (cmd === "build") {
    build();
    await manifest();
  } else if (cmd === "manifest") await manifest();
  else if (cmd === "generate") throw new Error("generate is gone: the bed is fitted from the local library. Run: node assets/audio/music/bed.mjs build");
  else throw new Error(`unknown command ${cmd}`);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
