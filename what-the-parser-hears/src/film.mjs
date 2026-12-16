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
  hud: "WRITINGS · WHAT THE PARSER HEARS",
  slug: "what-the-parser-hears-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The HUD's top-right devices. The counter is WARNINGS: it stays at 0 while a word and a number go
// wrong, and moves only when a parser or the program stops and says so. The badge is the film's
// answer, and it is true in every frame.
export const HUD = {
  counter: true,
  badge: { parts: ["ONE FILE", "2", "READERS"] },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "departures", theme: "paper" },
  { n: 1, roman: "I", word: "The guess", gloss: "one word, heard two ways", theme: "paper" },
  { n: 2, roman: "II", word: "Seventeen digits", gloss: "one number, heard two ways", theme: "paper" },
  { n: 3, roman: "III", word: "One line at the bottom", gloss: "a stricter format, and then it snows", theme: "night" },
  { n: 4, roman: "", word: "read back", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws as it opens (assets/plates/<id>.svg), which gives it the
// sound of a pencil. fig: plate number. counter: the HUD running index. lead / tail / hold tune the
// pauses around the line. Frame names are the chapter titles on qtube and YouTube.
const W0 = ["WARNINGS", 0];
export const FRAMES = [
  { id: "01", plate: "airfield", name: "Why does the board say false?", ch: 0, counter: W0, lead: 0.6, hold: 0.4 },
  { id: "02", name: "A settings file has two readers", ch: 0, counter: W0, hold: 0.5 },
  { id: "03", name: "The guess", ch: 1, card: true },
  { id: "04", plate: "trays", name: "A word, a number, or a yes or no?", ch: 1, fig: 1, counter: W0, lead: 0.6, hold: 0.3 },
  { id: "05", plate: "codebook", name: "The list that NO is on", ch: 1, fig: 2, counter: W0, hold: 0.9 },
  { id: "06", name: "The old list never went away", ch: 1, fig: 3, counter: W0, hold: 1.1 },
  { id: "07", name: "One file, ten programs", ch: 1, fig: 4, counter: W0, hold: 0.5 },
  { id: "08", name: "Seventeen digits", ch: 2, card: true },
  { id: "09", name: "Quote marks, and a stricter format", ch: 2, fig: 5, counter: W0, lead: 0.6, hold: 1.5 },
  { id: "10", plate: "wheels", name: "Where the airport gets paid", ch: 2, fig: 6, counter: W0, hold: 0.5 },
  { id: "11", name: "The seven becomes an eight", ch: 2, fig: 7, counter: W0, hold: 0.4 },
  { id: "12", name: "One line at the bottom", ch: 3, card: true },
  { id: "13", name: "At last, every parser agrees", ch: 3, fig: 8, counter: W0, lead: 0.6, hold: 0.6 },
  { id: "14", plate: "airfield", name: "The planes keep leaving", ch: 3, fig: 9, counter: W0, hold: 1.0 },
  { id: "15", name: "The last heading above it", ch: 3, fig: 10, counter: W0, hold: 0.8 },
  { id: "16", name: "The reader who misheard", ch: 3, fig: 11, counter: W0, hold: 2.8 },
  { id: "17", name: "The program can refuse", ch: 3, fig: 12, counter: W0, hold: 1.0 },
  { id: "18", plate: "tower", name: "Have it read back", ch: 4, fig: 13, counter: W0, hold: 1.8 },
  { id: "19", name: "Ask the parser what it heard", ch: 4, counter: W0, lead: 0.7, hold: 4.3 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// The file, the headset and the board stay where they are, so inside a chapter the cut is the soft
// one. The day comes back with the cure, in 18.
export const SEAMS = { "02": "cross", "05": "cross", "06": "cross", "07": "cross", 10: "cross", 11: "cross", 14: "cross", 15: "cross", 16: "cross", 17: "cross", 18: "dawn", 19: "chroma" };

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
