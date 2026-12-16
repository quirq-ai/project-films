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
  hud: "WRITINGS · A CODEX SESSION",
  slug: "codex-session-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the number of notes (items) Codex has on the disk in the example. It never goes
// down: taking the message back leaves it at 7. The badge says the same thing from the other side,
// and it is true all the way: in no frame does Codex erase one of its notes. Both are counted in
// lab/out.txt (3, 7, 7 again, 11, 15). Frames 18 and 19 tell the same day again from the first
// mistake, so there the counter has another name and starts again at 7 (then 11, then 14); frame 20
// is the first day again. Where the number grows inside a frame, the scene counts it.
export const HUD = {
  counter: true,
  badge: { parts: ["CODEX ERASED", "0", "OF ITS NOTES"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "codex", theme: "paper" },
  { n: 1, roman: "I", word: "The words and the work", gloss: "two files, and one is Codex's own", theme: "paper" },
  { n: 2, roman: "II", word: "Taking back", gloss: "what happens to the thread", theme: "paper" },
  { n: 3, roman: "III", word: "Asking again", gloss: "from a helper that has forgotten", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate that draws itself as the frame begins (assets/plates/<id>.svg). Frames
// that go straight on from the one before have none, and "shears" and "label" come in later.
// fig: plate number. counter: the HUD running index. lead / tail / hold tune the pauses around
// the line: the holds here leave time to read an exception in small print.
// Frame names are the chapter titles on qtube and YouTube.
const KEPT = (n) => ["NOTES KEPT", n];
const RERUN = (n) => ["SAME DAY, RUN AGAIN", n];
export const FRAMES = [
  { id: "01", name: "What goes back?", ch: 0, plate: "trio", counter: KEPT(0), lead: 0.8, hold: 1 },
  { id: "02", name: "A day at the lake", ch: 0, plate: "shelf", counter: KEPT(0) },
  { id: "03", name: "You meant lunch", ch: 0, counter: KEPT(7), hold: 0.3 },
  { id: "04", name: "Escape, Escape, Enter", ch: 0, counter: KEPT(7), hold: 0.3 },
  { id: "05", name: "Lunch is still at one", ch: 0, counter: KEPT(7), hold: 1 },
  { id: "06", name: "The words and the work", ch: 1, card: true },
  { id: "07", name: "Two files", ch: 1, plate: "cupboard", fig: 1, counter: KEPT(7), lead: 0.6, hold: 0.6 },
  { id: "08", name: "A thread, its turns, their items", ch: 1, plate: "oldfile", fig: 2, counter: KEPT(7), hold: 1 },
  { id: "09", name: "The note is not the plan", ch: 1, plate: "trio", fig: 3, counter: KEPT(7), hold: 0.8 },
  { id: "10", name: "Taking back", ch: 2, card: true },
  { id: "11", name: "You would expect a cut", ch: 2, plate: "column", fig: 4, counter: KEPT(7), lead: 0.6, hold: 0.3 },
  { id: "12", name: "Not one byte", ch: 2, fig: 5, counter: KEPT(7), hold: 0.6 },
  { id: "13", name: "A loose end", ch: 2, fig: 6, counter: KEPT(7), hold: 1.4 },
  { id: "14", name: "Asking again", ch: 3, card: true },
  { id: "15", name: "Nothing about the first try", ch: 3, plate: "column", fig: 7, counter: KEPT(7), lead: 0.6, hold: 0.6 },
  { id: "16", name: "Two moves, one known", ch: 3, fig: 8, counter: KEPT(8), hold: 1.5 },
  { id: "17", name: "The oldest times it can see", ch: 3, fig: 9, counter: KEPT(11), hold: 1.2 },
  { id: "18", name: "Say what you meant", ch: 4, plate: "shelf", fig: 10, counter: RERUN(7), lead: 0.7, hold: 0.6 },
  { id: "19", name: "Only what it wrote down", ch: 4, fig: 11, counter: RERUN(11), hold: 3.4 },
  { id: "20", name: "What it knows, not what it did", ch: 4, plate: "trio", counter: KEPT(15), lead: 0.9, hold: 4.4 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// "none" is no effect at all: the picture goes straight on across the cut. The day comes back with
// frame 18, so dawn is there and not at the close.
export const SEAMS = { "03": "none", "04": "none", "05": "none", "12": "none", "13": "none", "16": "none", "17": "none", "18": "dawn", "20": "cross" };

export const CARD_DUR = 2.9; // long enough to read the line under the title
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
