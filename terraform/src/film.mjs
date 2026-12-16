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
  hud: "WRITINGS · TERRAFORM",
  slug: "terraform-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The badge carries what stays true for the whole film: the file never changes, and the
// plan's answer does. The counter is how many of the three blocks exist: 0 for as long as
// there is only a plan, because a plan builds nothing.
export const HUD = {
  counter: true,
  badge: { parts: ["YOUR FILE", "3 BLOCKS", "UNCHANGED"], lock: true },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "terraform plan", theme: "paper" },
  { n: 1, roman: "I", word: "The map", gloss: "what needs what", theme: "paper" },
  { n: 2, roman: "II", word: "The asking", gloss: "who knows what a database is", theme: "paper" },
  { n: 3, roman: "III", word: "The memory", gloss: "one file, and everything in it", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const BUILT = (n) => ["BUILT", n];
export const FRAMES = [
  { id: "01", name: "What did it just work out?", ch: 0, plate: "site", counter: BUILT(0), lead: 0.6, hold: 0.3 },
  { id: "02", name: "Follow the password", ch: 0, plate: "plot", counter: BUILT(0), hold: 0.2 },
  { id: "03", name: "The map", ch: 1, card: true },
  { id: "04", name: "The file has no order", ch: 1, fig: 1, counter: BUILT(0), lead: 0.6, hold: 0.4 },
  { id: "05", name: "One mention, one arrow", ch: 1, fig: 2, counter: BUILT(0) },
  { id: "06", name: "The file becomes a map", ch: 1, plate: "map", fig: 3, counter: BUILT(0), hold: 0.5 },
  { id: "07", name: "The asking", ch: 2, card: true },
  { id: "08", name: "A program that knows what a database is", ch: 2, plate: "hatch", fig: 4, counter: BUILT(0), lead: 0.6 },
  { id: "09", name: "Three questions", ch: 2, fig: 5, counter: BUILT(0) },
  { id: "10", name: "Nothing on record, so three to add", ch: 2, fig: 6, counter: BUILT(0) },
  { id: "11", name: "The gaps in a plan", ch: 2, fig: 7, counter: BUILT(0) },
  { id: "12", name: "Say yes", ch: 2, plate: "map", fig: 8, counter: BUILT(2) },
  { id: "13", name: "Ask again, then build", ch: 2, fig: 9, counter: BUILT(2) },
  { id: "14", name: "The memory", ch: 3, card: true },
  { id: "15", name: "Write it down, or build it twice", ch: 3, plate: "plot", fig: 10, counter: BUILT(3), lead: 0.6, hold: 0.3 },
  { id: "16", name: "Same file, no changes", ch: 3, fig: 11, counter: BUILT(3) },
  { id: "17", name: "The password is in the file", ch: 3, plate: "ledger", fig: 12, counter: BUILT(3), hold: 0.6 },
  { id: "18", name: "Guard the file", ch: 3, plate: "safe", fig: 13, counter: BUILT(3), hold: 0.9 },
  { id: "19", name: "A plan is not a promise", ch: 3, plate: "crates", fig: 14, counter: BUILT(3) },
  { id: "20", name: "Three to add", ch: 4, pencil: false, counter: BUILT(0), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "cross", "12": "cross", "16": "cross" };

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
