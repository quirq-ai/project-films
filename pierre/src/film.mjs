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
  hud: "WRITINGS · PIERRE'S DIFFS",
  slug: "pierre-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The HUD's top-right devices. `counter: true` shows a running index (each frame's
// `counter: [LABEL, value]`). `badge` is an optional pill under it that carries the film's
// through-line for its whole length; `null` hides it.
// The counter is the number of elements on the page at that point of the example, read from the
// live page (FACTS.md): it hardly moves while everything else grows. The badge is true in every
// frame: one change, one tab.
export const HUD = {
  counter: true,
  badge: { parts: ["711 MB", "ONE", "TAB"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "711 MB", theme: "paper" },
  { n: 1, roman: "I", word: "Count it", gloss: "where every line would be", theme: "paper" },
  { n: 2, roman: "II", word: "Move through it", gloss: "a hundred kilometres on a page of three", theme: "paper" },
  { n: 3, roman: "III", word: "While it loads", gloss: "counting what has not arrived yet", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const ON = (n) => ["PIECES ON PAGE", n];
export const FRAMES = [
  { id: "01", name: "A change of 711 megabytes", ch: 0, counter: ON(0), lead: 0.6 },
  { id: "02", name: "Every line is something to keep", ch: 0, counter: ON(0) },
  { id: "03", name: "You only see fifty", ch: 0, counter: ON(0) },
  { id: "04", name: "Count it", ch: 1, card: true },
  { id: "05", name: "A height with nothing drawn", ch: 1, counter: ON(0) },
  { id: "06", name: "A hundred kilometres, added up", ch: 1, counter: ON(0) },
  { id: "07", name: "Anywhere in seventeen looks", ch: 1, counter: ON(0), hold: 0.5 },
  { id: "08", name: "Draw only what is there", ch: 1, counter: ON(1585), hold: 0.7 },
  { id: "09", name: "Move through it", ch: 2, card: true },
  { id: "10", name: "No page can be that tall", ch: 2, counter: ON(1585), hold: 1.2 },
  { id: "11", name: "So the page is a treadmill", ch: 2, counter: ON(1783), hold: 0.8 },
  { id: "12", name: "A list whose folders close", ch: 2, counter: ON(1783), hold: 0.9 },
  { id: "13", name: "Thirty thousand rows, two counts", ch: 2, counter: ON(1783), hold: 0.8 },
  { id: "14", name: "While it loads", ch: 3, card: true },
  { id: "15", name: "Counted as it arrives", ch: 3, counter: ON(0), hold: 1.9 },
  { id: "16", name: "As quick as two files", ch: 3, counter: ON(1645), hold: 0.8 },
  { id: "17", name: "It still reads every line", ch: 3, counter: ON(1645), hold: 0.6 },
  { id: "18", name: "What isn't drawn can't be found", ch: 3, counter: ON(1645), hold: 1.3 },
  { id: "19", name: "Draw only the part you can see", ch: 4, counter: ON(1645), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "03": "cross", "13": "cross" };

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
