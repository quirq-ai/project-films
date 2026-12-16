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
  hud: "WRITINGS · WHAT COMPRESSION KEEPS",
  slug: "what-compression-keeps-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The HUD counter is the film's question: how many letters the file on screen has lost. It
// stays at 0 while the file shrinks in chapter I, and jumps when the strip is torn (43,334
// letters, 45 kept: lab/out.txt). It goes back to 0 when the zip comes back.
export const HUD = {
  counter: true,
  badge: null,
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "night.log", theme: "paper" },
  { n: 1, roman: "I", word: "Folded", gloss: "the same file, in fewer bits", theme: "paper" },
  { n: 2, roman: "II", word: "Torn off", gloss: "only the newest lines are kept", theme: "paper" },
  { n: 3, roman: "III", word: "Last night", gloss: "somebody asks about the past", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube. Frame 13 stays on the plate of 12, so it
// has no pencil and no `plate` here. The figure numbers are in the scenes.
const LOST = (n) => ["LETTERS LOST", n];
export const FRAMES = [
  { id: "01", name: "What did it lose?", ch: 0, counter: LOST(0), lead: 0.6, hold: 0.5 },
  { id: "02", name: "One night at a lighthouse", ch: 0, plate: "tower", counter: LOST(0) },
  { id: "03", name: "Two ways to get smaller", ch: 0, counter: LOST(0), hold: 0.2 },
  { id: "04", name: "Folded", ch: 1, card: true },
  { id: "05", name: "One line, 120 bits", ch: 1, counter: LOST(0), lead: 0.6 },
  { id: "06", name: "It was said ten minutes ago", ch: 1, counter: LOST(0), hold: 0.4 },
  { id: "07", name: "Fifteen bits", ch: 1, counter: LOST(0) },
  { id: "08", name: "The lamp goes dark", ch: 1, plate: "lantern", counter: LOST(0) },
  { id: "09", name: "What you can guess is cheap", ch: 1, counter: LOST(0) },
  { id: "10", name: "Zip the zip", ch: 1, counter: LOST(0) },
  { id: "11", name: "Torn off", ch: 2, card: true },
  { id: "12", name: "A board that only shows now", ch: 2, plate: "shore", counter: LOST(0), lead: 0.6 },
  { id: "13", name: "Keep the newest line of each", ch: 2, counter: LOST(43289) },
  { id: "14", name: "Three lines left", ch: 2, counter: LOST(43289) },
  { id: "15", name: "Last night", ch: 3, card: true },
  { id: "16", name: "A boat on the rocks", ch: 3, plate: "sea", counter: LOST(43289), lead: 0.6 },
  { id: "17", name: "The line that is gone", ch: 3, counter: LOST(43289) },
  { id: "18", name: "The zip still has it", ch: 3, counter: LOST(0), hold: 0.5 },
  { id: "19", name: "Zip the past first", ch: 3, plate: "shelf", counter: LOST(0), hold: 1.7 },
  { id: "20", name: "When the names mislead", ch: 3, plate: "names", counter: LOST(0), hold: 0.7 },
  { id: "21", name: "Nothing, or the past", ch: 4, counter: LOST(0), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "06": "cross", "13": "cross", "18": "cross" };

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
