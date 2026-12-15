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
  hud: "WRITINGS · GIT",
  slug: "git-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The badge carries the film's point: nothing already in the store is ever edited. The counter
// is the number of objects in the lab's store (FACTS.md): it only goes up.
export const HUD = {
  counter: true,
  badge: { parts: ["STORE", "0", "EDITED"], lock: true },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "git commit", theme: "paper" },
  { n: 1, roman: "I", word: "The store", gloss: "files that never change", theme: "paper" },
  { n: 2, roman: "II", word: "The pointers", gloss: "the few files that do", theme: "paper" },
  { n: 3, roman: "III", word: "What it buys you", gloss: "merging, sharing, and a way back", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const OBJ = (n) => ["OBJECTS", n];
export const FRAMES = [
  { id: "01", name: "What did Git just write?", ch: 0, plate: "cabinet", counter: OBJ(0), lead: 0.6, hold: 0.3 },
  { id: "02", name: "Two ideas", ch: 0, counter: OBJ(0), hold: 0.2 },
  { id: "03", name: "The store", ch: 1, card: true },
  { id: "04", name: "A name made from the contents", ch: 1, plate: "name", fig: 1, counter: OBJ(0), lead: 0.6 },
  { id: "05", name: "Five objects", ch: 1, plate: "commits", fig: 2, counter: OBJ(0) },
  { id: "06", name: "Three more", ch: 1, plate: "commits", fig: 3, counter: OBJ(5), pencil: false },
  { id: "07", name: "You can't edit the past", ch: 1, fig: 4, counter: OBJ(8) },
  { id: "08", name: "Twenty-one years in a third of a gigabyte", ch: 1, fig: 5, counter: OBJ(8) },
  { id: "09", name: "The pointers", ch: 2, card: true },
  { id: "10", name: "A branch is 41 bytes", ch: 2, fig: 6, counter: OBJ(8), lead: 0.6 },
  { id: "11", name: "All that ever changes", ch: 2, plate: "cabinet", fig: 7, counter: OBJ(8) },
  { id: "12", name: "Write beside, then rename", ch: 2, fig: 8, counter: OBJ(8) },
  { id: "13", name: "Why index.lock exists", ch: 2, fig: 9, counter: OBJ(8) },
  { id: "14", name: "What it buys you", ch: 3, card: true },
  { id: "15", name: "The commit they share", ch: 3, plate: "graph", fig: 10, counter: OBJ(8), lead: 0.6, hold: 0.7 },
  { id: "16", name: "Three versions, by name", ch: 3, fig: 11, counter: OBJ(15) },
  { id: "17", name: "A merge adds two", ch: 3, plate: "graph", fig: 12, counter: OBJ(15), pencil: false },
  { id: "18", name: "A push: add, then point", ch: 3, fig: 13, counter: OBJ(17) },
  { id: "19", name: "The way back", ch: 3, fig: 14, counter: OBJ(17) },
  { id: "20", name: "Two limits", ch: 3, plate: "limits", fig: 15, counter: OBJ(17) },
  { id: "21", name: "Add, then point", ch: 4, plate: "cabinet", pencil: false, counter: OBJ(17), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "cross", "06": "pan", "17": "cross" };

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
