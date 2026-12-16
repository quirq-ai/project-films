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
  hud: "WRITINGS · THE QUIRQ",
  slug: "unit-of-work-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The HUD's top-right devices. `counter: true` shows a running index (each frame's
// `counter: [LABEL, value]`). `badge` is an optional pill under it that carries the film's
// through-line for its whole length (Innernet's was LOCAL · 0 B SENT with a padlock);
// `null` hides it.
export const HUD = {
  counter: true,
  // What the four tries of the film's one job used (lab/out.txt): the meter that always runs.
  badge: { parts: ["FOUR TRIES USED", "14.03¢"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "one meter", theme: "paper" },
  { n: 1, roman: "I", word: "Said", gloss: "ask the agent", theme: "paper" },
  { n: 2, roman: "II", word: "Spent", gloss: "ask the bill", theme: "night" },
  { n: 3, roman: "III", word: "Done", gloss: "look at the record", theme: "paper" },
  { n: 4, roman: "", word: "two meters", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// The counter is the film's second meter: how many of the four tries have been checked and found
// finished (lab/out.txt). It reads 0 until the check runs in frame 14, which ticks it to 3.
const DONE = (n) => ["FINISHED AND CHECKED", n];
export const FRAMES = [
  { id: "01", name: "What counts the work AI finishes?", ch: 0, plate: "wall", pencil: false, counter: DONE(0), lead: 0.6, hold: 0.7 },
  { id: "02", name: "One job: send back the gaming gear", ch: 0, plate: "shop", pencil: false, fig: 1, counter: DONE(0), hold: 0.9 },
  { id: "03", name: "Said", ch: 1, card: true },
  { id: "04", name: "Done, says the agent", ch: 1, plate: "shop", pencil: false, fig: 2, counter: DONE(0), lead: 0.6 },
  { id: "05", name: "A thank you counts as done", ch: 1, plate: "till", fig: 3, counter: DONE(0), hold: 1.9 },
  { id: "06", name: "The mouse was in the other order", ch: 1, plate: "shop", pencil: false, fig: 4, counter: DONE(0), hold: 0.3 },
  { id: "07", name: "Newer agents say it too", ch: 1, fig: 5, counter: DONE(0), hold: 0.6 },
  { id: "08", name: "Spent", ch: 2, card: true },
  { id: "09", name: "The try that failed cost the most", ch: 2, plate: "printer", fig: 6, counter: DONE(0), lead: 0.6, hold: 0.3 },
  { id: "10", name: "Two thirds went into failures", ch: 2, fig: 7, counter: DONE(0), hold: 0.6 },
  { id: "11", name: "Done", ch: 3, card: true },
  { id: "12", name: "Write down done first", ch: 3, fig: 8, counter: DONE(0), lead: 0.6, hold: 0.5 },
  { id: "13", name: "One owner", ch: 3, fig: 9, counter: DONE(0) },
  { id: "14", name: "Four said done, three were", ch: 3, fig: 10, counter: DONE(0), hold: 0.4 },
  { id: "15", name: "The second meter", ch: 3, plate: "wall", pencil: false, fig: 11, counter: DONE(3), hold: 1.4 },
  { id: "16", name: "The same work, graded twice", ch: 3, fig: 12, counter: DONE(3), hold: 0.4 },
  { id: "17", name: "A proposal, from quirq", ch: 3, fig: 13, counter: DONE(3), hold: 1.2 },
  { id: "18", name: "A unit of work", ch: 4, plate: "wall", pencil: false, counter: DONE(3), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "cross", "15": "cross", "16": "cross", "18": "cross" };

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
