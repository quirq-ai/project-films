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
  hud: "WRITINGS · THE STATE IS ENOUGH",
  slug: "markov-processes-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the number of rows the table on screen has: none before there is a table, one,
// then five; twenty and 5,242,880 in the two frames where now says more. The badge stays true in
// every frame, those two included: the table only ever looks at now, however now is described.
export const HUD = {
  counter: true,
  badge: { parts: ["LOOKS ONLY AT", "NOW"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "the question", theme: "paper" },
  { n: 1, roman: "I", word: "The bet", gloss: "only now counts", theme: "paper" },
  { n: 2, roman: "II", word: "What it buys", gloss: "from one click to forever", theme: "paper" },
  { n: 3, roman: "III", word: "Where it loses", gloss: "people go back", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// fig: plate number. counter: the HUD running index. lead / tail / hold tune the pauses around
// the line (first guesses, for the length; set them again when the scenes are built).
// Frame names are the chapter titles on qtube and YouTube.
const ROWS = (n) => ["ROWS", n];
export const FRAMES = [
  { id: "01", name: "How much of the past do you need?", ch: 0, counter: ROWS(0), lead: 0.7, hold: 0.5 },
  { id: "02", name: "None, says an old bet", ch: 0, counter: ROWS(0), hold: 0.6 },
  { id: "03", name: "The bet", ch: 1, card: true },
  { id: "04", name: "One page, four odds", ch: 1, fig: 1, counter: ROWS(1), lead: 0.6, hold: 0.8 },
  { id: "05", name: "A table that never asks how you got here", ch: 1, fig: 2, counter: ROWS(5), hold: 0.8 },
  { id: "06", name: "What it buys", ch: 2, card: true },
  { id: "07", name: "Two clicks ahead", ch: 2, fig: 3, counter: ROWS(5), lead: 0.6, hold: 1.4 },
  { id: "08", name: "Sixteen clicks, and the start is forgotten", ch: 2, fig: 4, counter: ROWS(5), hold: 1.2 },
  { id: "09", name: "The web, in about fifty rounds", ch: 2, fig: 5, counter: ROWS(5), hold: 1.4 },
  { id: "10", name: "Where it loses", ch: 3, card: true },
  { id: "11", name: "On nine pages in ten, it holds", ch: 3, fig: 6, counter: ROWS(5), lead: 0.6, hold: 1.4 },
  { id: "12", name: "But people go back", ch: 3, fig: 7, counter: ROWS(5), hold: 1.4 },
  { id: "13", name: "Same page, different futures", ch: 3, fig: 8, counter: ROWS(5), hold: 1.4 },
  { id: "14", name: "Describe now better", ch: 3, fig: 9, counter: ROWS(20), hold: 0.8 },
  { id: "15", name: "Five million rows to fill", ch: 3, fig: 10, counter: ROWS(5242880), hold: 1.2 },
  { id: "16", name: "None, if now says enough", ch: 4, counter: ROWS(20), lead: 0.9, hold: 4.2 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// 02, 05 and 14 go on in the picture before them, so they come in without a cut's jolt.
export const SEAMS = { "02": "cross", "05": "cross", 14: "cross" };

export const CARD_DUR = 3.0; // a card has two lines to read; the house's 2.6 is short for that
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
