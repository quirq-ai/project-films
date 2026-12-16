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
  hud: "WRITINGS · A CLAUDE CODE SESSION",
  slug: "claude-code-session-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter answers the film's question as it goes: sentences the viewer has lost in the
// example (FACTS.md). Two go with the window, and it stays at two: the map of frame 15 is in the
// file, so it isn't lost. The badge is true all the way: nobody ever pressed Save.
export const HUD = {
  counter: true,
  badge: { parts: ["SAVED BY HAND", "0", "TIMES"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "claude", theme: "paper" },
  { n: 1, roman: "I", word: "Written down", gloss: "what was in the file, and what wasn't", theme: "paper" },
  { n: 2, roman: "II", word: "Going back", gloss: "a new program, the same file", theme: "paper" },
  { n: 3, roman: "III", word: "What can still go wrong", gloss: "two windows, and thirty days", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg), named in stage 2.
// fig: plate number. counter: the HUD running index. lead / tail / hold tune the pauses around
// the line: the holds here leave time to read an exception in small print.
// Frame names are the chapter titles on qtube and YouTube.
const LOST = (n) => ["SENTENCES LOST", n];
export const FRAMES = [
  { id: "01", name: "What did you lose?", ch: 0, counter: LOST(0), lead: 0.8, hold: 0.9 },
  { id: "02", name: "A page for Ada's party", ch: 0, counter: LOST(0) },
  { id: "03", name: "Two sentences in", ch: 0, counter: LOST(0), hold: 0.4 },
  { id: "04", name: "Written down", ch: 1, card: true },
  { id: "05", name: "It was writing all along", ch: 1, fig: 1, counter: LOST(0), lead: 0.6 },
  { id: "06", name: "One talk, one file, one name", ch: 1, fig: 2, counter: LOST(0), hold: 1.1 },
  { id: "07", name: "Not in the file yet", ch: 1, fig: 3, counter: LOST(0) },
  { id: "08", name: "What went with the window", ch: 1, fig: 4, counter: LOST(2), hold: 0.9 },
  { id: "09", name: "Going back", ch: 2, card: true },
  { id: "10", name: "A new program, the same file", ch: 2, fig: 5, counter: LOST(2), lead: 0.6, hold: 0.6 },
  { id: "11", name: "Why so large?", ch: 2, fig: 6, counter: LOST(2), hold: 0.9 },
  { id: "12", name: "The file is enough", ch: 2, fig: 7, counter: LOST(2), hold: 0.4 },
  { id: "13", name: "What can still go wrong", ch: 3, card: true },
  { id: "14", name: "Two windows, one file", ch: 3, fig: 8, counter: LOST(2), lead: 0.6, hold: 0.4 },
  { id: "15", name: "The last thing you asked for", ch: 3, fig: 9, counter: LOST(2), hold: 0.4 },
  { id: "16", name: "A copy for each", ch: 3, fig: 10, counter: LOST(2), hold: 0.6 },
  { id: "17", name: "Thirty days", ch: 3, fig: 11, counter: LOST(2), hold: 0.8 },
  { id: "18", name: "Only borrowing it", ch: 4, counter: LOST(2), lead: 0.9, hold: 4.4 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// "none" is no effect at all: the picture goes straight on across the cut.
export const SEAMS = { "03": "none", "06": "pan", "07": "pan", "08": "none", "15": "none" };

export const CARD_DUR = 2.9; // long enough to read the line under the title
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
