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
  hud: "WRITINGS · THE TEN HARDEST PROBLEMS",
  slug: "hardest-problems-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the number of results found to stand on one of the ten problems (lab step 5):
// 30, 37, 107, 191, 1,002 and 1,405. One rule all the way: the abstract states the if, and the
// result is the paper's own. The word NP-hard (9,616 abstracts) is a search count, so it gets
// its own number in frame 15 and never enters this one. The label gains the word IFS in frame 04,
// when the voice does. The badge is the day of the count and of every state on screen.
export const HUD = {
  counter: true,
  badge: { parts: ["AS OF", "16 DEC", "2026"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns: the day
// comes back with the first frame after it, which here is the close.
export const CHAPTERS = [
  { n: 0, roman: "", word: "1 ÷ 7", theme: "paper" },
  { n: 1, roman: "I", word: "The map", gloss: "one dot for each result that waits", theme: "paper" },
  { n: 2, roman: "II", word: "They begin to fall", gloss: "a dot lights up when its if is gone", theme: "night" },
  { n: 3, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const IFS = (n) => ["IFS COUNTED", n];
const NONE = ["COUNTED", 0];
export const FRAMES = [
  { id: "01", name: "Which problem matters most?", ch: 0, counter: NONE, lead: 0.6, hold: 0.3 },
  { id: "02", name: "One divided by seven", ch: 0, fig: 1, counter: NONE, hold: 0.5 },
  { id: "03", name: "A proof that starts with if", ch: 0, fig: 2, counter: NONE },
  { id: "04", name: "Count the ifs", ch: 0, fig: 3, counter: IFS(0), hold: 0.85 },
  { id: "05", name: "The map", ch: 1, card: true },
  { id: "06", name: "The famous puzzles", ch: 1, fig: 4, counter: IFS(0), lead: 0.6, hold: 1.0 },
  { id: "07", name: "Fame is a poor guide", ch: 1, fig: 5, counter: IFS(30) },
  { id: "08", name: "Physics did not wait", ch: 1, fig: 6, counter: IFS(37) },
  { id: "09", name: "Bridges gather ifs", ch: 1, fig: 7, counter: IFS(107) },
  { id: "10", name: "Adding meets multiplying", ch: 1, fig: 8, counter: IFS(191), hold: 0.5 },
  { id: "11", name: "Eight hundred ifs", ch: 1, fig: 9, counter: IFS(1002), hold: 0.5 },
  { id: "12", name: "They begin to fall", ch: 2, card: true },
  { id: "13", name: "The if goes out", ch: 2, fig: 10, counter: IFS(1002), lead: 0.6, hold: 1.0 },
  { id: "14", name: "Checked in minutes", ch: 2, fig: 11, counter: IFS(1002), hold: 0.45 },
  { id: "15", name: "An if in one word", ch: 2, fig: 12, counter: IFS(1405), lead: 1.0, hold: 1.1 },
  { id: "16", name: "What a count cannot see", ch: 2, fig: 13, counter: IFS(1405), hold: 1.2 },
  { id: "17", name: "Rank them by what moves", ch: 3, counter: IFS(1405), lead: 0.9, hold: 5.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "cross", "08": "pan", "09": "pan" };

export const CARD_DUR = 3.2; // long enough to read the line under the chapter's name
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
