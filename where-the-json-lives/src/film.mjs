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
  hud: "WRITINGS · WHERE THE JSON LIVES",
  slug: "where-the-json-lives-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The badge is the one record the film follows. The counter is each chapter's own score
// (FACTS.md): records read to find the umbrella, changes lost, files brought back out.
export const HUD = {
  counter: true,
  badge: { parts: ["TAG", "1042"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "tag 1042", theme: "paper" },
  { n: 1, roman: "I", word: "What will you ask?", gloss: "finding it again", theme: "paper" },
  { n: 2, roman: "II", word: "What can't you lose?", gloss: "changing it, safely", theme: "paper" },
  { n: 3, roman: "III", word: "Who can take it away?", gloss: "whose program you now need", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const READ = (n) => ["RECORDS READ", n];
const LOST = (n) => ["CHANGES LOST", n];
const BACK = (n) => ["FILES BACK OUT", n];
export const FRAMES = [
  { id: "01", name: "Where should it live?", ch: 0, plate: "tram", counter: READ(0), lead: 0.6 },
  { id: "02", name: "A file, if you know its name", ch: 0, plate: "drawers", pencil: false, counter: READ(1), hold: 2.0 },
  { id: "03", name: "What will you ask?", ch: 1, card: true },
  { id: "04", name: "Nobody knows the tag", ch: 1, plate: "wall", pencil: false, fig: 1, counter: READ(20000), lead: 0.6, hold: 1.9 },
  { id: "05", name: "A program that answers questions", ch: 1, plate: "wall", fig: 2, counter: READ(20000), hold: 0.9 },
  { id: "06", name: "Tell it what you'll ask", ch: 1, plate: "wall", pencil: false, fig: 3, counter: READ(20000) },
  { id: "07", name: "Straight to the blue umbrellas", ch: 1, plate: "wall", pencil: false, fig: 4, counter: READ(8) },
  { id: "08", name: "What can't you lose?", ch: 2, card: true },
  { id: "09", name: "Read it all, save it all", ch: 2, plate: "desk", pencil: false, fig: 5, counter: LOST(0), lead: 0.6, hold: 1.1 },
  { id: "10", name: "Saved over the top", ch: 2, plate: "desk", pencil: false, fig: 6, counter: LOST(1), hold: 1.1 },
  { id: "11", name: "Almost half, without a word", ch: 2, fig: 7, counter: LOST(992), hold: 1.5 },
  { id: "12", name: "Taking turns", ch: 2, plate: "desk", pencil: false, fig: 8, counter: LOST(0), hold: 1.0 },
  { id: "13", name: "What a lost change costs", ch: 2, plate: "desk", pencil: false, fig: 9, counter: LOST(0) },
  { id: "14", name: "Who can take it away?", ch: 3, card: true },
  { id: "15", name: "Now you need one program", ch: 3, plate: "wall", pencil: false, fig: 10, counter: BACK(0), lead: 0.6, hold: 0.9 },
  { id: "16", name: "Theirs to change", ch: 3, plate: "wall", pencil: false, fig: 11, counter: BACK(0), hold: 0.9 },
  { id: "17", name: "Papers in a fireproof safe", ch: 3, plate: "wall", pencil: false, fig: 12, counter: BACK(0) },
  { id: "18", name: "Twenty thousand files again", ch: 3, plate: "wall", pencil: false, fig: 13, counter: BACK(20000) },
  { id: "19", name: "One computer, one change at a time", ch: 3, plate: "wall", pencil: false, fig: 14, counter: BACK(20000), hold: 1.6 },
  { id: "20", name: "Where it should live", ch: 4, plate: "tram", pencil: false, counter: BACK(20000), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "06": "cross", "07": "cross", "12": "cross", "16": "pan", "17": "pan" };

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
