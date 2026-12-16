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
  hud: "WRITINGS · TURBOREPO OR NX",
  slug: "turborepo-vs-nx-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the number of parts that were really built in the run on screen, counted by the
// lab's own build step. Its other half, FROM MEMORY, is drawn under the badge by the scenes
// (src/scenes/_stage.mjs): the two always add up to the twelve parts. The badge is the case that
// every frame is about: twelve parts, and one change.
export const HUD = {
  counter: true,
  badge: { parts: ["12 PARTS", "1", "CHANGE"] },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "which one?", theme: "paper" },
  { n: 1, roman: "I", word: "Only what it touches", gloss: "one promise, kept twice", theme: "paper" },
  { n: 2, roman: "II", word: "Who draws the map", gloss: "the lists, or the code itself", theme: "paper" },
  { n: 3, roman: "III", word: "Wrong, and green", gloss: "a perfect run, with one thing missing", theme: "night" },
  { n: 4, roman: "", word: "the answer", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const BUILT = (n) => ["BUILT", n];
export const FRAMES = [
  { id: "01", name: "The same promise", ch: 0, plate: "hill", counter: BUILT(0), lead: 0.7, pencil: false },
  { id: "02", name: "Twelve parts", ch: 0, plate: "press", fig: 1, counter: BUILT(0), pencil: false },
  { id: "03", name: "The tax goes up", ch: 0, fig: 2, counter: BUILT(0) },
  { id: "04", name: "Only what it touches", ch: 1, card: true },
  { id: "05", name: "Build once, keep a copy", ch: 1, fig: 3, counter: BUILT(0) },
  { id: "06", name: "Six of twelve", ch: 1, fig: 4, counter: BUILT(0) },
  { id: "07", name: "Both keep the promise", ch: 1, fig: 5, counter: BUILT(0) },
  { id: "08", name: "Who draws the map", ch: 2, card: true },
  { id: "09", name: "Which part uses which", ch: 2, plate: "sheet", fig: 6, counter: BUILT(0) },
  { id: "10", name: "Turborepo reads the lists", ch: 2, plate: "front", fig: 7, counter: BUILT(0) },
  { id: "11", name: "Nx opens the code", ch: 2, plate: "front", fig: 8, counter: BUILT(0), pencil: false },
  { id: "12", name: "One line is missing", ch: 2, plate: "front", fig: 9, counter: BUILT(0), pencil: false },
  { id: "13", name: "Built, and still 120", ch: 2, plate: "sheet", fig: 10, counter: BUILT(0), pencil: false },
  { id: "14", name: "Nx found the path", ch: 2, plate: "sheet", fig: 11, counter: BUILT(0), pencil: false },
  { id: "15", name: "Wrong, and green", ch: 3, card: true },
  { id: "16", name: "Told less, it skips more", ch: 3, plate: "stick", fig: 12, counter: BUILT(0) },
  { id: "17", name: "The wrong answer is faster", ch: 3, fig: 13, counter: BUILT(1) },
  { id: "18", name: "Change the bottom, watch the top", ch: 3, plate: "hand", fig: 14, counter: BUILT(1), pencil: false },
  { id: "19", name: "Can your lists tell it all?", ch: 4, fig: 15, counter: BUILT(6) },
  { id: "20", name: "Trust, or look", ch: 4, counter: BUILT(6), hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// The town stays where it is from frame to frame, so most cuts are soft ones.
export const SEAMS = {
  "02": "cross", "03": "cross", "06": "cross", "07": "cross", "10": "cross", "11": "cross", "12": "cross", "13": "cross", "14": "cross",
  "17": "cross", "18": "cross", "19": "dawn", "20": "chroma",
};

export const CARD_DUR = 3.0; // a card has two lines to read; at 2.6 the second is up for 1.7 s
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
