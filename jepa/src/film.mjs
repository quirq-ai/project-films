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
  hud: "WRITINGS · JEPA",
  slug: "jepa-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn.
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the number of pixels the machine on screen has drawn: 0 all film long, and 1,024
// in the one frame where a machine does draw. The badge stays true in every frame, that one
// included: nobody in this film ever guesses a leaf.
export const HUD = {
  counter: true,
  badge: { parts: ["LEAVES GUESSED", "0"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "the card", theme: "paper" },
  { n: 1, roman: "I", word: "Guess, don’t draw", gloss: "a game that marks itself", theme: "paper" },
  { n: 2, roman: "II", word: "The trap", gloss: "a perfect score, and nothing learned", theme: "paper" },
  { n: 3, roman: "III", word: "Imagine the next move", gloss: "from a photo to a robot’s hand", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: what the scene is drawn on (it also plays the pencil mark at the start). fig: plate
// number. counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// Frame names are the chapter titles on qtube and YouTube.
const PX = (n) => ["PIXELS DRAWN", n];
export const FRAMES = [
  { id: "01", name: "What's behind the card?", ch: 0, counter: PX(0), lead: 0.7, hold: 0.4 },
  { id: "02", name: "A trap, and a robot at the end", ch: 0, counter: PX(0), hold: 0.9 },
  { id: "03", name: "Guess, don't draw", ch: 1, card: true },
  { id: "04", name: "The picture is its own answer key", ch: 1, fig: 1, counter: PX(0), lead: 0.6, hold: 0.8 },
  { id: "05", name: "Nobody can guess every leaf", ch: 1, plate: "toy", fig: 2, counter: PX(0), hold: 1.0 },
  { id: "06", name: "So ask for a description", ch: 1, plate: "bench", fig: 3, counter: PX(0), hold: 0.5 },
  { id: "07", name: "Guess the list, draw nothing", ch: 1, plate: "bench", fig: 4, counter: PX(0), hold: 2.0 },
  { id: "08", name: "The trap", ch: 2, card: true },
  { id: "09", name: "The helper is the machine itself", ch: 2, plate: "bench", fig: 5, counter: PX(0), lead: 0.6, hold: 0.7 },
  { id: "10", name: "A perfect score for knowing nothing", ch: 2, plate: "map", fig: 6, counter: PX(0), hold: 1.4 },
  { id: "11", name: "Guard one: a slow copy", ch: 2, plate: "bench", fig: 7, counter: PX(0), hold: 1.7 },
  { id: "12", name: "Guard two: a round cloud", ch: 2, plate: "map", fig: 8, counter: PX(0), hold: 2.1 },
  { id: "13", name: "A worse score that finds the cup", ch: 2, plate: "map", fig: 9, counter: PX(0), hold: 1.8 },
  { id: "14", name: "Imagine the next move", ch: 3, card: true },
  { id: "15", name: "It expects what comes next", ch: 3, plate: "trace", fig: 10, counter: PX(0), lead: 0.6, hold: 2.4 },
  { id: "16", name: "Add a push", ch: 3, plate: "arm", fig: 11, counter: PX(0), hold: 1.5 },
  { id: "17", name: "Try the moves in its head", ch: 3, plate: "fan", fig: 12, counter: PX(0), hold: 1.4 },
  { id: "18", name: "A real arm, a real cup", ch: 3, plate: "arm", fig: 13, counter: PX(0), hold: 2.2 },
  { id: "19", name: "Motion yes, photos no", ch: 3, fig: 14, counter: PX(0), hold: 2.2 },
  { id: "20", name: "It guesses what it means", ch: 4, counter: PX(0), lead: 0.9, hold: 4.4 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "cross", "07": "pan", "13": "cross" };

export const CARD_DUR = 3.0; // the house's 2.6 leaves a card's second line up for 1.7 s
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
