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
  hud: "WRITINGS · PARSING BASH",
  slug: "bash-parsing-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the number of names cp is given (FACTS.md): two as the line is typed, three once
// the bare name is cut at its space, two again when it has its quote marks. It tells the whole plot.
export const HUD = {
  counter: true,
  badge: null,
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "Enter", theme: "paper" },
  { n: 1, roman: "I", word: "The shape", gloss: "where words end, and how they join", theme: "paper" },
  { n: 2, roman: "II", word: "The words", gloss: "read again, just before they are used", theme: "paper" },
  { n: 3, roman: "III", word: "Why the order matters", gloss: "what a value can do, and what it can't", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws as it opens (assets/plates/<id>.svg), which gives it the
// sound of a pencil. fig: plate number. counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// Frame names are the chapter titles on qtube and YouTube.
const NAMES = (n) => ["NAMES FOR CP", n];
export const FRAMES = [
  { id: "01", name: "Not a directory?", ch: 0, counter: NAMES(2), lead: 0.6, hold: 0.3 },
  { id: "02", plate: "bench", name: "It reads your line twice", ch: 0, counter: NAMES(2) },
  { id: "03", name: "The shape", ch: 1, card: true },
  { id: "04", plate: "bench", name: "A space ends a word", ch: 1, fig: 1, counter: NAMES(2), lead: 0.6 },
  { id: "05", name: "A quote mark changes the rule", ch: 1, fig: 2, counter: NAMES(2) },
  { id: "06", name: "A command inside a word", ch: 1, fig: 3, counter: NAMES(2) },
  { id: "07", name: "Two commands, and nothing has run", ch: 1, fig: 4, counter: NAMES(2) },
  { id: "08", name: "The words", ch: 2, card: true },
  { id: "09", plate: "press", name: "Now each word is read again", ch: 2, fig: 5, counter: NAMES(2), lead: 0.6 },
  { id: "10", plate: "cutter", name: "A bare name gets cut", ch: 2, fig: 6, counter: NAMES(2) },
  { id: "11", plate: "calendar", name: "The date comes first", ch: 2, fig: 7, counter: NAMES(3) },
  { id: "12", plate: "cutter", name: "In quotes, it stays whole", ch: 2, fig: 8, counter: NAMES(3) },
  { id: "13", name: "Three names, one error", ch: 2, fig: 9, counter: NAMES(3), hold: 0.3 },
  { id: "14", name: "Why the order matters", ch: 3, card: true },
  { id: "15", name: "Could a value add a command?", ch: 3, fig: 10, counter: NAMES(3), lead: 0.6, hold: 0.4 },
  { id: "16", name: "The shape was already settled", ch: 3, fig: 11, counter: NAMES(3), hold: 0.3 },
  { id: "17", name: "Why bash can't warn you", ch: 3, fig: 12, counter: NAMES(3), hold: 0.6 },
  { id: "18", plate: "cutter", name: "Two more quote marks", ch: 3, fig: 13, counter: NAMES(3), hold: 0.7 },
  { id: "19", name: "Once for shape, once for words", ch: 4, counter: NAMES(2), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// Where the strip stays put and the reading goes on, the cut is the soft one.
export const SEAMS = { "05": "cross", "06": "cross", "07": "cross", 10: "cross", 11: "cross", 12: "cross", 13: "cross", 16: "cross" };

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
