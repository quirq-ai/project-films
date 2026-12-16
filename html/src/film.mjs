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
  hud: "WRITINGS · HTML",
  slug: "html-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the number of the page's five mistakes the browser has dealt with so far. The
// badge is the film's through-line: the file itself is never repaired, whatever the page does.
export const HUD = {
  counter: true,
  badge: { parts: ["ONE FILE", "312 B", "NEVER FIXED"], lock: true },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "kettle.html", theme: "paper" },
  { n: 1, roman: "I", word: "The mistakes", gloss: "a rule for every one", theme: "paper" },
  { n: 2, roman: "II", word: "The gaps", gloss: "a ready answer for every one", theme: "paper" },
  { n: 3, roman: "III", word: "The catch", gloss: "opening is not the same as being right", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const DEALT = (n) => ["MISTAKES DEALT WITH", n];
export const FRAMES = [
  { id: "01", name: "Five mistakes, and it opens", ch: 0, counter: DEALT(0), lead: 0.6, hold: 0.7 },
  { id: "02", name: "Why does it still open?", ch: 0, counter: DEALT(0), hold: 0.3 },
  { id: "03", name: "The mistakes", ch: 1, card: true },
  { id: "04", name: "Marked strict, it stops at line four", ch: 1, fig: 1, counter: DEALT(0), lead: 0.6, hold: 1.0 },
  { id: "05", name: "Nine pages in ten had a mistake", ch: 1, fig: 2, counter: DEALT(0), hold: 1.2 },
  { id: "06", name: "So browser makers wrote a rule book", ch: 1, plate: "book", fig: 3, counter: DEALT(0), hold: 0.9 },
  { id: "07", name: "Tags open boxes inside boxes", ch: 1, plate: "tray", pencil: false, fig: 4, counter: DEALT(0) },
  { id: "08", name: "The wrong tag still closes the heading", ch: 1, plate: "lids", fig: 5, counter: DEALT(1) },
  { id: "09", name: "Crossed tags are cut apart", ch: 1, fig: 6, counter: DEALT(2), hold: 0.5 },
  { id: "10", name: "Broken again, ten thousand ways", ch: 1, fig: 7, counter: DEALT(2), lead: 0.8, hold: 0.5 },
  { id: "11", name: "Three browsers, the same boxes", ch: 1, fig: 8, counter: DEALT(2), hold: 1.2 },
  { id: "12", name: "The gaps", ch: 2, card: true },
  { id: "13", name: "480 settings nobody wrote", ch: 2, plate: "cabinet", fig: 9, counter: DEALT(2), lead: 0.6, hold: 0.5 },
  { id: "14", name: "The price turns into nonsense", ch: 2, fig: 10, counter: DEALT(3), hold: 0.8 },
  { id: "15", name: "A typo becomes a plain text field", ch: 2, fig: 11, counter: DEALT(4), hold: 1.3 },
  { id: "16", name: "Hidden is set to false", ch: 2, fig: 12, counter: DEALT(4) },
  { id: "17", name: "So the line is hidden", ch: 2, fig: 12, counter: DEALT(5), hold: 0.5 },
  { id: "18", name: "The catch", ch: 3, card: true },
  { id: "19", name: "It opened with three things wrong", ch: 3, fig: 13, counter: DEALT(5), lead: 0.6 },
  { id: "20", name: "Two of the five are marked", ch: 3, fig: 14, counter: DEALT(5), lead: 0.7, hold: 1.2 },
  { id: "21", name: "The harmful three are not", ch: 3, fig: 15, counter: DEALT(5), hold: 0.4 },
  { id: "22", name: "The book has rules for writers too", ch: 3, plate: "book", fig: 16, counter: DEALT(5), hold: 1.1 },
  { id: "23", name: "Always open, not always right", ch: 4, plate: "tray", pencil: false, counter: DEALT(5), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// 02, 11, 17, 20 and 21 begin on what the frame before left on screen, so they cut softly.
export const SEAMS = { "02": "cross", "11": "cross", "17": "cross", "20": "cross", "21": "cross" };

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
