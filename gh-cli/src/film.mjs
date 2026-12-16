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
  hud: "WRITINGS · GITHUB CLI",
  slug: "gh-cli-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the number of messages gh has sent in the lab's one run (FACTS.md): 0, then 5
// questions, then the sixth, which asks for the pull request. It stands still through the whole
// last chapter, because nothing there needs gh. The badge is the film's other half: no part of
// the drawing is in any of them.
export const HUD = {
  counter: true,
  badge: { parts: ["DRAWING", "0 B", "SENT BY gh"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "gh pr create", theme: "paper" },
  { n: 1, roman: "I", word: "The railway", gloss: "Git carries the work", theme: "paper" },
  { n: 2, roman: "II", word: "The telegraph", gloss: "gh can only ask", theme: "night" },
  { n: 3, roman: "III", word: "The page", gloss: "GitHub keeps it", theme: "paper" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const MSG = (n) => ["gh MESSAGES", n];
// The stage (assets/plates/world.svg) stays in place from 02 to 17, so the pencil mark is heard
// only where something is drawn new: the stage in 02, the key in 10. In 12 and 13 the scenes count
// something else (ANSWERS LOST), because those are other runs; card 14 brings the six back.
export const FRAMES = [
  { id: "01", name: "Who made the pull request?", ch: 0, counter: MSG(0), lead: 0.6, hold: 0.3 },
  { id: "02", name: "A heron, only on your computer", ch: 0, plate: "world", fig: 1, counter: MSG(0) },
  { id: "03", name: "An offer: please take it in", ch: 0, plate: "world", pencil: false, fig: 2, counter: MSG(0), hold: 0.5 },
  { id: "04", name: "A railway and a telegraph", ch: 0, plate: "world", pencil: false, fig: 3, counter: MSG(0) },
  { id: "05", name: "The railway", ch: 1, card: true },
  { id: "06", name: "Eleven questions for Git", ch: 1, plate: "world", pencil: false, fig: 4, counter: MSG(5), lead: 0.6, hold: 0.8 },
  { id: "07", name: "Git carries the heron", ch: 1, plate: "world", pencil: false, fig: 5, counter: MSG(5) },
  { id: "08", name: "Still no pull request", ch: 1, plate: "world", pencil: false, fig: 6, counter: MSG(5), lead: 1.0 },
  { id: "09", name: "The telegraph", ch: 2, card: true },
  { id: "10", name: "The whole message", ch: 2, plate: "key", fig: 7, counter: MSG(6), lead: 0.6 },
  { id: "11", name: "Number seven, and no copy", ch: 2, plate: "world", pencil: false, fig: 8, counter: MSG(6), hold: 0.5 },
  { id: "12", name: "What if the answer gets lost?", ch: 2, plate: "world", pencil: false, fig: 9, hold: 0.4 },
  { id: "13", name: "Look before you ask again", ch: 2, plate: "world", pencil: false, fig: 10, hold: 0.4 },
  { id: "14", name: "The page", ch: 3, card: true, counter: MSG(6) },
  { id: "15", name: "The legs are too short", ch: 3, plate: "phone", pencil: false, fig: 11, counter: MSG(6), lead: 0.6, hold: 0.5 },
  { id: "16", name: "Longer legs, by Git alone", ch: 3, plate: "world", pencil: false, fig: 12, counter: MSG(6) },
  { id: "17", name: "Merged, from a phone", ch: 3, plate: "phone", pencil: false, fig: 13, counter: MSG(6), hold: 0.6 },
  { id: "18", name: "Git carried, gh asked, GitHub made it", ch: 4, counter: MSG(6), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// Where the stage stays in place, the cut is soft; where the film goes to it, the sheet moves.
export const SEAMS = { "02": "pan", "03": "cross", "04": "cross", "07": "pan", "08": "cross", "11": "pan", "12": "cross", "13": "cross", "16": "cross", "17": "cross" };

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
