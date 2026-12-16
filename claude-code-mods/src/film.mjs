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
  hud: "WRITINGS · CLAUDE CODE MODS",
  slug: "claude-code-mods-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The HUD's top-right devices. The counter follows the film's one stake: is Priya's fix in the
// team's copy (1) or gone (0)? In the open it counts rules against locks, and in frames 10 and
// 11 it counts how many of the eight pushes the mod stopped. The badge is the through-line.
export const HUD = {
  counter: true,
  badge: { parts: ["A SENTENCE", "IS NOT", "A LOCK"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "One push", theme: "paper" },
  { n: 1, roman: "I", word: "The moment before", gloss: "where a small program of yours can stand", theme: "paper" },
  { n: 2, roman: "II", word: "Eight ways to say it", gloss: "a mod that reads the words, and a mod that looks", theme: "paper" },
  { n: 3, roman: "III", word: "The way round", gloss: "a message from one session to another, and the price", theme: "night" },
  { n: 4, roman: "", word: "The answer", theme: "paper" },
];

const FIX = "PRIYA'S FIX";
const STOPPED = "STOPPED, OF 8";

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
export const FRAMES = [
  { id: "01", name: "A sentence is not a lock", ch: 0, plate: "chest", fig: 1, counter: ["RULES", 1], lead: 0.6 },
  { id: "02", name: "One push would wipe out Priya's fix", ch: 0, plate: "line", fig: 2, counter: [FIX, 1], hold: 0.6 },
  { id: "03", name: "The moment before", ch: 1, card: true },
  { id: "04", name: "Claude asks, Claude Code runs", ch: 1, plate: "line", fig: 3, counter: [FIX, 1], hold: 0.7 },
  { id: "05", name: "A small program at that moment", ch: 1, plate: "line", fig: 4, counter: [FIX, 1], pencil: false, hold: 0.6 },
  { id: "06", name: "It can watch", ch: 1, plate: "line", fig: 5, counter: [FIX, 1], pencil: false, hold: 0.6 },
  { id: "07", name: "It can change", ch: 1, plate: "line", fig: 6, counter: [FIX, 1], pencil: false, hold: 1.1 },
  { id: "08", name: "It can stop", ch: 1, plate: "line", fig: 7, counter: [FIX, 1], pencil: false, hold: 0.6 },
  { id: "09", name: "Eight ways to say it", ch: 2, card: true },
  { id: "10", name: "The mod stopped three", ch: 2, plate: "line", fig: 8, counter: [STOPPED, 0], hold: 1.0 },
  { id: "11", name: "Go and look: seven", ch: 2, plate: "line", fig: 9, counter: [STOPPED, 3], pencil: false, hold: 1.2 },
  { id: "12", name: "If the mod breaks", ch: 2, plate: "line", fig: 10, counter: [FIX, 1], pencil: false, hold: 2.8 },
  { id: "13", name: "The way round", ch: 3, card: true },
  { id: "14", name: "One Claude writes to another", ch: 3, plate: "night", fig: 11, counter: [FIX, 1], hold: 0.8 },
  { id: "15", name: "A message is an event too", ch: 3, plate: "night", fig: 12, counter: [FIX, 1], pencil: false, hold: 0.8 },
  { id: "16", name: "A mod runs as you", ch: 3, plate: "safe", fig: 13, counter: [FIX, 1], hold: 1.2 },
  { id: "17", name: "The right push goes through", ch: 4, plate: "line", fig: 14, counter: [FIX, 1], hold: 1.0 },
  { id: "18", name: "Between the asking and the doing", ch: 4, plate: "line", counter: [FIX, 1], pencil: false, hold: 4.4 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// The view stays the same from 04 to 08, from 10 to 11, from 14 to 15 and from 17 to 18, so
// those turns are soft. The day comes back with 17, the first frame after the night chapter.
export const SEAMS = { "05": "cross", "06": "cross", "07": "cross", "08": "cross", "11": "cross", "15": "cross", "17": "dawn", "18": "cross" };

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
