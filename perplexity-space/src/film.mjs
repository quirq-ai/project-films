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
  hud: "WRITINGS · PERPLEXITY SPACE",
  slug: "perplexity-space-explainer",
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
// `null` hides it. Here the counter is the program's own total (lab/out.txt), and the badge says
// what never goes in.
export const HUD = {
  counter: true,
  badge: { parts: ["PASSWORDS INSIDE", "NONE"], lock: true },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "six lines", theme: "paper" },
  { n: 1, roman: "I", word: "What goes in", gloss: "almost nothing of yours", theme: "paper" },
  { n: 2, roman: "II", word: "What is left", gloss: "two files and a row", theme: "night" },
  { n: 3, roman: "III", word: "What gets out", gloss: "the wall and the gateway, tested", theme: "paper" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const SUM = (n) => ["TOTAL", n];
export const FRAMES = [
  { id: "01", name: "Nobody has read it", ch: 0, counter: SUM(0), lead: 0.6, hold: 0.3 },
  { id: "02", name: "Not on your computer", ch: 0, plate: "laptop", counter: SUM(0) },
  { id: "03", name: "Not in a corner of it", ch: 0, plate: "fence", counter: SUM(0), hold: 0.2 },
  { id: "04", name: "A computer made of software", ch: 0, counter: SUM(0), hold: 0.4 },
  { id: "05", name: "What goes in", ch: 1, card: true },
  { id: "06", name: "None of your files", ch: 1, counter: SUM(0), lead: 0.6, hold: 0.3 },
  { id: "07", name: "Only what it is sent", ch: 1, counter: SUM(0) },
  { id: "08", name: "Nothing leaves by itself", ch: 1, counter: SUM(32) },
  { id: "09", name: "A password it never sees", ch: 1, counter: SUM(32) },
  { id: "10", name: "Forty, in memory only", ch: 1, counter: SUM(32), hold: 0.4 },
  { id: "11", name: "What is left", ch: 2, card: true },
  { id: "12", name: "A computer becomes a file", ch: 2, counter: SUM(40), lead: 0.6 },
  { id: "13", name: "Nobody home", ch: 2, counter: SUM(40), hold: 0.3 },
  { id: "14", name: "Forty-two", ch: 2, plate: "pair", counter: SUM(40), hold: 1.8 },
  { id: "15", name: "Half an hour in no time", ch: 2, plate: "clocks", counter: SUM(42), hold: 0.4 },
  { id: "16", name: "Deleted", ch: 2, counter: SUM(42) },
  { id: "17", name: "What gets out", ch: 3, card: true },
  { id: "18", name: "Twelve try the wall", ch: 3, plate: "near", counter: SUM(42), lead: 0.6, hold: 0.5 },
  { id: "19", name: "Seven get round the gateway", ch: 3, plate: "round", counter: SUM(42) },
  { id: "20", name: "Every address is a way out", ch: 3, counter: SUM(42), hold: 0.4 },
  { id: "21", name: "Little in, little out", ch: 4, counter: SUM(42), lead: 0.9, hold: 4.6 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "08": "pan", "09": "cross", "13": "cross" };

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
