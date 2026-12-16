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
  hud: "WRITINGS · BUILDING CHROMIUM",
  slug: "chromium-deps-explainer",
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
  badge: { parts: ["ONE FILE", "433", "VERSIONS"], lock: true },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "a scanned letter", theme: "paper" },
  { n: 1, roman: "I", word: "The file", gloss: "every version, written down", theme: "paper" },
  { n: 2, roman: "II", word: "The shelf", gloss: "nothing compiled twice", theme: "paper" },
  { n: 3, roman: "III", word: "The empty shelf", gloss: "a new compiler, and a first build at home", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const DONE = (n) => ["COMPILED", n];
export const FRAMES = [
  { id: "01", name: "One browser, hundreds of projects", ch: 0, plate: "apart", counter: DONE(0), lead: 0.6, hold: 0.3 },
  { id: "02", name: "They keep changing", ch: 0, plate: "pair", counter: DONE(0) },
  { id: "03", name: "The file", ch: 1, card: true },
  { id: "04", name: "Every version, written down", ch: 1, plate: "scroll", counter: DONE(0), lead: 0.6, hold: 0.3 },
  { id: "05", name: "PDFium gets faster", ch: 1, plate: "scan", counter: DONE(0) },
  { id: "06", name: "A robot changes one line", ch: 1, plate: "robot", counter: DONE(0), hold: 0.4 },
  { id: "07", name: "The shelf", ch: 2, card: true },
  { id: "08", name: "Eighty thousand files", ch: 2, plate: "compile", counter: DONE(0), lead: 0.6, hold: 0.3 },
  { id: "09", name: "Name a piece by what goes in", ch: 2, plate: "shelf", counter: DONE(0) },
  { id: "10", name: "Look on the shelf first", ch: 2, plate: "both", counter: DONE(0), hold: 0.3 },
  { id: "11", name: "Has anyone compiled this already?", ch: 2, plate: "hatch", counter: DONE(0) },
  { id: "12", name: "A hundred and six", ch: 2, counter: DONE(106), hold: 0.6 },
  { id: "13", name: "Thirty-four minutes later", ch: 2, plate: "morning", counter: DONE(106), hold: 0.4 },
  { id: "14", name: "The empty shelf", ch: 3, card: true },
  { id: "15", name: "A new compiler changes every name", ch: 3, plate: "entry", counter: DONE(73418), lead: 0.6, hold: 0.6 },
  { id: "16", name: "At home, the shelf starts empty", ch: 3, plate: "home", counter: DONE(73418), hold: 0.6 },
  { id: "17", name: "One file, and nothing twice", ch: 4, plate: "whole", pencil: false, counter: DONE(106), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "pan", "06": "cross", 10: "pan", 11: "pan", 13: "cross" };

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
