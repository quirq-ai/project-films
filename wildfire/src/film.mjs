// Film data and timing: the one file that says what this film is. Scene length comes from
// the real narration (assets/audio/vo/meta.json): a short lead-in, the line, a breath.
// Chapter cards are silent. Before the voice exists every line counts as 4 seconds.
//
//   node src/film.mjs        print the frame table with absolute times

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { THEMES } from "./themes/index.mjs";

export const W = 1920;
export const H = 1080;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const voFile = path.join(root, "assets/audio/vo/meta.json");
const VO = fs.existsSync(voFile) ? JSON.parse(fs.readFileSync(voFile, "utf8")) : {};

// Who the film is about. `hud` is the top-left HUD line; `slug` names the delivered files.
export const BRAND = {
  hud: "WILDFIRE SPREAD · FIELD GUIDE",
  slug: "wildfire-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The HUD's top-right devices. `counter: true` shows a running index (each frame's
// `counter: [LABEL, value]`). `badge` is an optional pill under it that carries the film's
// through-line for its whole length (Innernet's was LOCAL · 0 B SENT with a padlock);
// `null` hides it.
export const HUD = {
  counter: true,
  badge: null, // e.g. { parts: ["LOCAL", "0 B", "SENT"], lock: true }
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "ignition", theme: "paper" },
  { n: 1, roman: "I", word: "Hour by hour", gloss: "scrub · track · change", theme: "paper" },
  { n: 2, roman: "II", word: "One sweep", gloss: "arrival · pace · edge", theme: "night" },
  { n: 3, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// The HUD counter is the burn summary's "Area burned" for the state on screen (live, 10 Dec
// 2026); clip scenes step it in time with their frames.
const AC = (v) => ["ACRES BURNED", v];
// A clip's own "Area burned" reading, frame by frame (assets/captures/clips.json, read off the
// page as each frame was captured). `cnt` schedules the HUD counter to follow it: one step
// every half second of video, only when the reading changes: [seconds into the scene, acres,
// step length]. The clips start with their scene.
const CLIPS = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "../assets/captures/clips.json"), "utf8"));
const cnt = (name, step = 15) => {
  const a = CLIPS[name].area, out = [];
  let last = null;
  for (let v = 0; v < a.length; v += step) {
    if (a[v] === last) continue;
    // each step eases over the half second that leads up to its frame, so the HUD lands on
    // the reading as the frame shows it
    out.push([+(Math.max(0, v - step) / 30).toFixed(3), a[v], +(step / 30).toFixed(3)]);
    last = a[v];
  }
  return out;
};
const CELLS = ["CELLS", 47520]; // 264 x 180 (src/field.js:5-6)
export const FRAMES = [
  { id: "01", name: "Two in the afternoon", ch: 0, counter: AC(0), cnt: cnt("hook"), lead: 0.7 },
  { id: "02", name: "Wildfire Spread", ch: 0, counter: AC(2248), hold: 0.4 },
  { id: "03", name: "Chapter I", ch: 1, card: true },
  { id: "04", name: "Scrub", ch: 1, fig: 1, counter: AC(2248), cnt: cnt("scrub"), lead: 0.6 },
  { id: "05", name: "Hot spots", ch: 1, fig: 2, counter: AC(8), cnt: cnt("hot") },
  { id: "06", name: "Spot fire", ch: 1, fig: 3, counter: AC(579), cnt: cnt("spot") },
  { id: "07", name: "Containment line", ch: 1, fig: 4, counter: AC(2248), cnt: cnt("line"), tail: 0.9 },
  { id: "08", name: "Chapter II", ch: 2, card: true },
  { id: "09", name: "One sweep", ch: 2, plate: "sweep", fig: 5, counter: CELLS, lead: 0.6 },
  { id: "10", name: "Pace", ch: 2, plate: "pace", fig: 6, counter: CELLS },
  { id: "11", name: "The edge", ch: 2, plate: "edge", fig: 7, counter: AC(1531) },
  { id: "12", name: "Close", ch: 3, counter: AC(2248), cnt: cnt("close"), lead: 1.0, hold: 3.0 },
];
export const SEAMS = { "02": "cross" };

export const CARD_DUR = 2.6;
const LEAD = 0.45; // silence before the line starts
const TAIL = 0.7; // breath after it ends

export function timing() {
  let t = 0;
  const segs = FRAMES.map((f) => {
    const vo = VO[f.id] ?? null;
    const lead = f.card ? 0 : f.lead ?? LEAD;
    const dur = f.card ? CARD_DUR : +(lead + (vo?.duration ?? 4) + (f.tail ?? TAIL) + (f.hold ?? 0)).toFixed(3);
    const seg = {
      ...f,
      theme: CHAPTERS[f.ch].theme,
      start: +t.toFixed(3),
      dur,
      voStart: vo ? +(t + lead).toFixed(3) : null,
      vo: vo ? { text: vo.text, file: vo.file, duration: vo.duration, words: vo.words } : null,
    };
    t += dur;
    return seg;
  });
  return { segs, total: +t.toFixed(3) };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const { segs, total } = timing();
  const fmt = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
  for (const s of segs) console.log(`${s.id}  ${fmt(s.start)}  ${s.dur.toFixed(2).padStart(6)}s  ${s.name}${s.vo || s.card ? "" : "  (no voice yet)"}`);
  console.log(`total ${fmt(total)} (${total}s)`);
}
