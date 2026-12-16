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
  hud: "WRITINGS · TOML",
  slug: "toml-files-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the number of programs that asked the file for your setting, and the badge is the
// number that have read the file. Both are counted in lab/out.txt: one program is met first, nine
// more in frame 12, where the badge turns to 10 as they arrive (part 4), and nobody asks for the
// setting (part 2) until the heading is right: the counter turns to 1 on "somebody asked", frame 15.
export const HUD = {
  counter: true,
  badge: { parts: ["READ BY", "1", "PROGRAM"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "line-length = 40", theme: "paper" },
  { n: 1, roman: "I", word: "The tree", gloss: "what TOML makes of your text", theme: "paper" },
  { n: 2, roman: "II", word: "The asking", gloss: "what the program does with it", theme: "paper" },
  { n: 3, roman: "III", word: "Banana", gloss: "how to find out if anyone is asking", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// fig: plate number. counter: the HUD running index (frame 15 changes it itself, on its word).
// lead / tail / hold tune the pauses around the line. The holds leave a quiet second after "its own
// fruit" (06), "somebody asked" (15) and "one under the other" (16), and four seconds for each
// exception in small print (11, 12, 14, 17).
// Frame names are the chapter titles on qtube and YouTube.
const ASKED = (n) => ["ASKED FOR IT", n];
export const FRAMES = [
  { id: "01", name: "All done, and nothing changed", ch: 0, counter: ASKED(0), lead: 0.8, hold: 0.7 },
  { id: "02", name: "Follow the forty", ch: 0, counter: ASKED(0), hold: 0.2 },
  { id: "03", name: "The tree", ch: 1, card: true },
  { id: "04", name: "A branch and a fruit", ch: 1, fig: 1, counter: ASKED(0), lead: 0.6, hold: 0.3 },
  { id: "05", name: "One way to read it", ch: 1, fig: 2, counter: ASKED(0) },
  { id: "06", name: "Where TOML stops", ch: 1, fig: 3, counter: ASKED(0), hold: 1.1 },
  { id: "07", name: "The asking", ch: 2, card: true },
  { id: "08", name: "Name by name", ch: 2, fig: 4, counter: ASKED(0), lead: 0.6 },
  { id: "09", name: "Two letters", ch: 2, fig: 5, counter: ASKED(0), hold: 0.8 },
  { id: "10", name: "It really was all done", ch: 2, fig: 6, counter: ASKED(0), hold: 0.8 },
  { id: "11", name: "How loud is a mistake?", ch: 2, fig: 7, counter: ASKED(0), hold: 0.9 },
  { id: "12", name: "Nine more programs", ch: 2, fig: 8, counter: ASKED(0), hold: 1.7 },
  { id: "13", name: "Banana", ch: 3, card: true },
  { id: "14", name: "Write nonsense", ch: 3, fig: 9, counter: ASKED(0), lead: 0.6, hold: 0.8 },
  { id: "15", name: "A complaint is good news", ch: 3, fig: 10, counter: ASKED(1), hold: 1.0 },
  { id: "16", name: "Seven days, one under the other", ch: 4, fig: 11, counter: ASKED(1), lead: 0.7, hold: 1.3 },
  { id: "17", name: "What banana can't tell you", ch: 4, fig: 12, counter: ASKED(1), hold: 2.6 },
  { id: "18", name: "It waits to be asked", ch: 4, counter: ASKED(1), lead: 0.9, hold: 4.8 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// "none" is no effect at all: the picture goes straight on across the cut, because the file and the
// tree stay where they are.
export const SEAMS = { "02": "none", "05": "none", "06": "none", "09": "none", 10: "pan", 12: "cross", 15: "none", 16: "dawn", 18: "cross" };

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
