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
  hud: "WRITINGS · LLVM",
  slug: "llvm-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter says what the same program is made of now (FACTS.md), and its label says what is
// being counted: characters, words and signs, parts of a tree, steps, instructions, bytes. The badge is the answer it gives for the numbers 1 to
// 1,000: the one thing no rewrite may change.
export const HUD = {
  counter: true,
  badge: { parts: ["ANSWER", "500,500"], lock: true },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card. Night falls at the first `theme: "night"` card and lasts until the close: what
// you write is read by day (I), what the machine makes of it happens in the dark (II and III).
export const CHAPTERS = [
  { n: 0, roman: "", word: "sum.c", theme: "paper" },
  { n: 1, roman: "I", word: "Read it", gloss: "from characters to steps", theme: "paper" },
  { n: 2, roman: "II", word: "Improve it", gloss: "a hundred passes, one answer", theme: "night" },
  { n: 3, roman: "III", word: "Fit it to the chip", gloss: "from steps to bytes", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index as the frame opens; the scenes change it on the word (k.counter). lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
export const FRAMES = [
  { id: "01", name: "Six lines a chip can't read", ch: 0, plate: "chip", counter: ["CHARACTERS", 97], lead: 0.6, hold: 0.3 },
  { id: "02", name: "Four bytes it can read", ch: 0, plate: "chip", fig: 1, counter: ["CHARACTERS", 97], hold: 0.2 },
  { id: "03", name: "Read it", ch: 1, card: true },
  { id: "04", name: "Cut into forty-one words", ch: 1, fig: 2, counter: ["CHARACTERS", 97], lead: 0.6 },
  { id: "05", name: "A tree says what belongs where", ch: 1, plate: "tree", fig: 3, counter: ["WORDS AND SIGNS", 41], hold: 0.2 },
  { id: "06", name: "A list of thirty-three steps", ch: 1, plate: "tree", fig: 4, pencil: false, counter: ["PARTS OF A TREE", 29], hold: 0.6 },
  { id: "07", name: "One list for many languages", ch: 1, plate: "tools", fig: 5, counter: ["STEPS", 33] },
  { id: "08", name: "Improve it", ch: 2, card: true },
  { id: "09", name: "Nine trips to memory for one number", ch: 2, plate: "memory", fig: 6, counter: ["STEPS", 33], lead: 0.6 },
  { id: "10", name: "A hundred passes, twelve steps left", ch: 2, plate: "memory", fig: 7, pencil: false, counter: ["STEPS", 33] },
  { id: "11", name: "Stuck at one number a tick", ch: 2, plate: "watch", fig: 8, counter: ["STEPS", 12] },
  { id: "12", name: "A longer list, six times faster", ch: 2, plate: "watch", fig: 9, pencil: false, counter: ["STEPS", 12] },
  { id: "13", name: "Change anything except the answer", ch: 2, fig: 10, counter: ["STEPS", 46], hold: 0.5 },
  { id: "14", name: "Where the rule says no", ch: 2, plate: "watch", fig: 11, pencil: false, counter: ["STEPS", 46], hold: 0.6 },
  { id: "15", name: "Fit it to the chip", ch: 3, card: true },
  { id: "16", name: "Instructions this chip really has", ch: 3, plate: "core-arm", fig: 12, counter: ["STEPS", 46], lead: 0.6, hold: 1.2 },
  { id: "17", name: "Forty names, fourteen places", ch: 3, plate: "places", fig: 13, counter: ["INSTRUCTIONS", 41], hold: 0.6 },
  { id: "18", name: "164 bytes", ch: 3, fig: 14, counter: ["INSTRUCTIONS", 41], hold: 0.7 },
  { id: "19", name: "Only bytes are left", ch: 4, plate: "chain", counter: ["BYTES", 164], lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "cross", "06": "cross", "10": "cross", "12": "cross" }; // the same drawing goes on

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
