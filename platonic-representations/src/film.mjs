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
  hud: "WRITINGS · PLATONIC REPRESENTATIONS",
  slug: "platonic-representations-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the size of the crowd in the test each frame tells of (FACTS.md): 1,024 things
// in the lab and in the 2024 paper, fifteen million in the 2026 one, 3,200 photos in the caption
// study. The badge says what stays true all the way: no model here learned from the other.
export const HUD = {
  counter: true,
  badge: { parts: ["TWO MODELS", "TRAINED", "APART"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "a violin", theme: "paper" },
  { n: 1, roman: "I", word: "Ask them both", gloss: "one question, two lists", theme: "paper" },
  { n: 2, roman: "II", word: "Two shadows", gloss: "why they might agree", theme: "night" },
  { n: 3, roman: "III", word: "Look closer", gloss: "the same test, a bigger crowd", theme: "paper" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube. Plates come in stage 2.
const CROWD = (n) => ["THE CROWD", n];
export const FRAMES = [
  { id: "01", name: "One violin, two AIs", ch: 0, plate: "machines", counter: CROWD(1), lead: 0.6, hold: 0.3 },
  { id: "02", name: "Their insides don't compare", ch: 0, counter: CROWD(1), hold: 0.2 },
  { id: "03", name: "Ask them both", ch: 1, card: true },
  { id: "04", name: "Which ten are most like it?", ch: 1, fig: 1, counter: CROWD(1024), lead: 0.6, hold: 0.4 },
  { id: "05", name: "What the one that sees picks", ch: 1, fig: 2, counter: CROWD(1024) },
  { id: "06", name: "What the one that reads picks", ch: 1, fig: 3, counter: CROWD(1024) },
  { id: "07", name: "Three of ten", ch: 1, fig: 4, counter: CROWD(1024), hold: 0.3 },
  { id: "08", name: "It isn't luck", ch: 1, fig: 5, counter: CROWD(1024), hold: 0.3 },
  { id: "09", name: "Not just emoji", ch: 1, fig: 6, counter: CROWD(1024) },
  { id: "10", name: "Two shadows", ch: 2, card: true },
  { id: "11", name: "Plato's cave", ch: 2, plate: "cave", fig: 7, counter: CROWD(1024), lead: 0.6, hold: 0.3 },
  { id: "12", name: "A hypothesis, not a proof", ch: 2, plate: "cave", fig: 8, counter: CROWD(1024), hold: 0.6 },
  { id: "13", name: "Look closer", ch: 3, card: true },
  { id: "14", name: "From a thousand to fifteen million", ch: 3, fig: 9, counter: CROWD(1024), lead: 0.6, hold: 0.7 },
  { id: "15", name: "Thirteen becomes less than one", ch: 3, fig: 10, counter: CROWD(15000000), hold: 0.4 },
  { id: "16", name: "Violins everywhere", ch: 3, fig: 11, counter: CROWD(15000000), hold: 0.3 },
  { id: "17", name: "The outline holds", ch: 3, fig: 12, counter: CROWD(15000000), hold: 0.5 },
  { id: "18", name: "One caption leaves a lot out", ch: 3, plate: "room", fig: 13, counter: CROWD(3200), hold: 0.3 },
  { id: "19", name: "What nobody knows yet", ch: 3, fig: 14, counter: CROWD(1024), hold: 0.3 },
  { id: "20", name: "The same rough outline", ch: 4, counter: CROWD(1024), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// The night ends at card 13, so dawn breaks there and not on the last frame.
export const SEAMS = { "12": "pan", "13": "dawn", "20": "chroma" };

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
