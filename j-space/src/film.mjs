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
  hud: "WRITINGS · THE J-SPACE",
  slug: "j-space-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The badge is true in every frame, with or without the swap: the word is never said. The
// counter is what the AI answers to our question: 8, then 6 when ant goes in, then 8 again.
export const HUD = {
  counter: true,
  badge: { parts: ["SPIDER", "SAID 0", "TIMES"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "the question", theme: "paper" },
  { n: 1, roman: "I", word: "Read it", gloss: "what the numbers are holding", theme: "paper" },
  { n: 2, roman: "II", word: "Write to it", gloss: "change one word, and look again", theme: "paper" },
  { n: 3, roman: "III", word: "What stays dark", gloss: "the rest of it, and the limits", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const A = (n) => ["ANSWER", n];
export const FRAMES = [
  { id: "01", name: "Eight legs, and nobody said spider", ch: 0, plate: "web", fig: 1, counter: A(8), lead: 0.6, hold: 0.2 },
  { id: "02", name: "Layers of numbers, no labels", ch: 0, plate: "tower", fig: 2, counter: A(8), hold: 0.4 },
  { id: "03", name: "Read it", ch: 1, card: true },
  { id: "04", name: "Push the numbers a little", ch: 1, plate: "rack", fig: 3, counter: A(8), lead: 0.6, hold: 0.3 },
  { id: "05", name: "A pattern for each word", ch: 1, plate: "rack", fig: 4, counter: A(8), pencil: false },
  { id: "06", name: "Spider, then legs, then eight", ch: 1, fig: 5, counter: A(8), hold: 0.4 },
  { id: "07", name: "About twenty-five words at once", ch: 1, plate: "room", fig: 6, counter: A(8), hold: 0.5 },
  { id: "08", name: "A small space, or only an echo?", ch: 1, plate: "floor", fig: 7, counter: A(8), pencil: false, hold: 0.6 },
  { id: "09", name: "Write to it", ch: 2, card: true },
  { id: "10", name: "Spider out, ant in", ch: 2, plate: "room", fig: 8, counter: A(8), lead: 0.6 },
  { id: "11", name: "Eight becomes six", ch: 2, fig: 9, counter: A(6), hold: 0.9 },
  { id: "12", name: "Fifty more questions", ch: 2, fig: 10, counter: A(6), hold: 0.9 },
  { id: "13", name: "What stays dark", ch: 3, card: true },
  { id: "14", name: "Switch the words off", ch: 3, plate: "floor", fig: 11, counter: A(8), lead: 0.6, hold: 0.6 },
  { id: "15", name: "Words, but not how they join", ch: 3, fig: 12, counter: A(8), hold: 0.7 },
  { id: "16", name: "Tried on other AIs", ch: 3, plate: "tower2", fig: 13, counter: A(8), hold: 1.2 },
  { id: "17", name: "Not a feeling", ch: 3, plate: "window", fig: 14, counter: A(8), hold: 0.9 },
  { id: "18", name: "What it was thinking about", ch: 4, plate: "web", fig: 15, pencil: false, counter: A(8), lead: 0.9, hold: 4.4 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// The tower stands in one place, so frames that go on with the same picture cross softly.
export const SEAMS = { "02": "cross", "05": "cross", "07": "cross", "08": "cross", "11": "cross" };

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
