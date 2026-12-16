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
  hud: "WRITINGS · BLINK",
  slug: "blink-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the number of times style, layout and paint have run for what the film has shown
// so far, counted in the lab (FACTS.md). It stands still through the frozen scroll. The badge is
// the film's point, checked in the lab with 1,000 random changes.
export const HUD = {
  counter: true,
  badge: { parts: ["OUT OF ORDER", "0"], lock: true },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "one click", theme: "paper" },
  { n: 1, roman: "I", word: "Three steps", gloss: "always in this order", theme: "paper" },
  { n: 2, roman: "II", word: "The lock", gloss: "finished work stays finished", theme: "paper" },
  { n: 3, roman: "III", word: "The price", gloss: "late pictures, and wrong ones", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const RUN = (n) => ["STEPS RUN", n];
export const FRAMES = [
  { id: "01", name: "How does a page become a picture?", ch: 0, counter: RUN(0), lead: 0.6, hold: 0.3 },
  { id: "02", name: "The click draws nothing", ch: 0, counter: RUN(0) },
  { id: "03", name: "First, let the code finish", ch: 0, counter: RUN(0), hold: 0.2 },
  { id: "04", name: "Three steps", ch: 1, card: true },
  { id: "05", name: "Style: what it looks like", ch: 1, fig: 1, counter: RUN(1), lead: 0.6, hold: 0.5 },
  { id: "06", name: "Layout: where it goes", ch: 1, fig: 2, counter: RUN(2) },
  { id: "07", name: "Paint paints nothing", ch: 1, fig: 3, counter: RUN(3), hold: 0.4 },
  { id: "08", name: "A list becomes dots", ch: 1, fig: 4, counter: RUN(3), hold: 0.8 },
  { id: "09", name: "The lock", ch: 2, card: true },
  { id: "10", name: "The rectangle that kept growing", ch: 2, fig: 5, counter: RUN(3), lead: 0.6 },
  { id: "11", name: "Finished work is locked", ch: 2, fig: 6, counter: RUN(3), hold: 0.3 },
  { id: "12", name: "Frozen, and still scrolling", ch: 2, fig: 7, counter: RUN(3), hold: 0.3 },
  { id: "13", name: "The price", ch: 3, card: true },
  { id: "14", name: "A question in the middle", ch: 3, fig: 8, counter: RUN(6), lead: 0.6 },
  { id: "15", name: "Ask a thousand times", ch: 3, fig: 9, counter: RUN(2007), hold: 0.4 },
  { id: "16", name: "One mistake reaches the screen", ch: 3, fig: 10, counter: RUN(2010) },
  { id: "17", name: "Nine files in ten are tests", ch: 3, fig: 11, counter: RUN(2010), hold: 0.9 },
  { id: "18", name: "Step by step", ch: 4, pencil: false, counter: RUN(2010), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "pan", "03": "pan", "06": "pan", "07": "pan", "08": "pan", 11: "pan", 12: "pan", 15: "pan", 16: "pan", 17: "pan" };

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
