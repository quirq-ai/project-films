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
  hud: "WRITINGS · THE SEA OF NODES",
  slug: "sea-of-nodes-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter follows the multiply, the one step the film is about (FACTS.md): which step it is
// in the order the computer runs. In the sea it has no place, so the label changes and the
// number is how many of the four lines' steps have none: all five when the list goes (07), two
// once the test and the returns hang on the thick lines (08), the multiply and the add; one when
// the add has landed (10). In 15 and 16 it
// counts what the voice counts. The badge is what stays true all the way through: the typed
// lines never change, only their order.
export const HUD = {
  counter: true,
  badge: { parts: ["YOUR LINES", "UNCHANGED"], lock: true },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card. The list is on land, the sea is by day, and night falls at the shore, where the
// sea ends; the close returns at dawn.
export const CHAPTERS = [
  { n: 0, roman: "", word: "f(x, y)", theme: "paper" },
  { n: 1, roman: "I", word: "The list", gloss: "the order you typed", theme: "paper" },
  { n: 2, roman: "II", word: "The sea", gloss: "only what needs what", theme: "paper" },
  { n: 3, roman: "III", word: "The shore", gloss: "what the freedom costs", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate that draws on as the frame opens (it gets the pencil sound); the
// other frames use plates that are already there.
// counter: the HUD running index as the frame opens; the scenes change it on the word
// (k.counter). lead / tail / hold tune the pauses around the line.
// Frame names are the chapter titles on qtube and YouTube.
export const FRAMES = [
  { id: "01", name: "Who changed the order?", ch: 0, counter: ["THE MULTIPLY IS STEP", 1], lead: 0.6 },
  { id: "02", name: "A program is not a list", ch: 0, plate: "sheet", counter: ["THE MULTIPLY IS STEP", 2] },
  { id: "03", name: "The list", ch: 1, card: true },
  { id: "04", name: "The test doesn't need the multiply", ch: 1, plate: "wharf", pencil: false, counter: ["THE MULTIPLY IS STEP", 1], lead: 0.6, hold: 0.4 },
  { id: "05", name: "Most compilers keep the list", ch: 1, counter: ["THE MULTIPLY IS STEP", 1] },
  { id: "06", name: "The sea", ch: 2, card: true },
  { id: "07", name: "Throw the list away", ch: 2, counter: ["STEPS WITH NO PLACE", 0], lead: 0.6 },
  { id: "08", name: "A thick line for steps that must wait", ch: 2, counter: ["STEPS WITH NO PLACE", 5] },
  { id: "09", name: "Nothing holds the multiply", ch: 2, counter: ["STEPS WITH NO PLACE", 2], hold: 1.0 },
  { id: "10", name: "The order is written last", ch: 2, plate: "landing", counter: ["STEPS WITH NO PLACE", 2] },
  { id: "11", name: "It never had a place", ch: 2, counter: ["STEPS WITH NO PLACE", 1] },
  { id: "12", name: "The shore", ch: 3, card: true },
  { id: "13", name: "Whole numbers put it back on top", ch: 3, counter: ["THE MULTIPLY IS STEP", 2], lead: 0.6, hold: 0.5 },
  { id: "14", name: "A step that can fail stays put", ch: 3, plate: "berth", counter: ["THE MULTIPLY IS STEP", 1], hold: 0.4 },
  { id: "15", name: "Three steps in four have no choice", ch: 3, counter: ["STEPS WITH NO CHOICE", 0], hold: 0.4 },
  { id: "16", name: "Twenty visits for one change", ch: 3, counter: ["VISITS FOR ONE CHANGE", 0], hold: 0.8 },
  { id: "17", name: "V8 goes back to boxes", ch: 3, counter: ["THE MULTIPLY IS STEP", 2], hold: 0.5 },
  { id: "18", name: "Why Java can keep the sea", ch: 3, plate: "dial", counter: ["THE MULTIPLY IS STEP", 1] },
  { id: "19", name: "An order you choose at the end", ch: 4, counter: ["STEPS WITH NO PLACE", 2], lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "05": "cross", "08": "cross", "09": "cross", "11": "cross" }; // the same wharf, sea or landing goes on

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
