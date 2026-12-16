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
  hud: "WRITINGS · DOCKER",
  slug: "docker-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The badge carries the film's point: nothing here ever starts a new computer. The counter is
// the clock of the lab's traced run (lab/out.txt): milliseconds since Enter, then since exit.
export const HUD = {
  counter: true,
  badge: { parts: ["NEW COMPUTERS", "0", "STARTED"] },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "docker run", theme: "paper" },
  { n: 1, roman: "I", word: "The relay", gloss: "five programs, one after another", theme: "paper" },
  { n: 2, roman: "II", word: "The view", gloss: "what Linux will show it", theme: "night" },
  { n: 3, roman: "III", word: "On its own", gloss: "one parent, one Linux, one way out", theme: "paper" },
  { n: 4, roman: "", word: "exit", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
// The counter's values are the traced run's, rounded (lab/out.txt, section 2).
const MS = (n) => ["MS SINCE ENTER", n];
const END = (n) => ["MS SINCE EXIT", n];
export const FRAMES = [
  { id: "01", name: "What is a container, really?", ch: 0, plate: "computer", pencil: false, counter: MS(98), lead: 0.6, hold: 0.3 },
  { id: "02", name: "A new computer, already four days old", ch: 0, counter: MS(98), hold: 0.4 },
  { id: "03", name: "Your shell, seen from outside", ch: 0, plate: "hall", fig: 1, counter: MS(98) },
  { id: "04", name: "One process, two numbers", ch: 0, plate: "plinth", fig: 2, counter: MS(98), hold: 0.4 },
  { id: "05", name: "Linux hides the rest", ch: 0, plate: "hall", pencil: false, fig: 3, counter: MS(98), hold: 0.3 },
  { id: "06", name: "The relay", ch: 1, card: true },
  { id: "07", name: "docker only asks", ch: 1, plate: "relay", fig: 4, counter: MS(8), lead: 0.6 },
  { id: "08", name: "Written down, not running", ch: 1, plate: "relay", fig: 5, counter: MS(34) },
  { id: "09", name: "A list of what it may see", ch: 1, plate: "relay", fig: 6, counter: MS(37) },
  { id: "10", name: "A helper that stays", ch: 1, plate: "relay", fig: 7, counter: MS(48) },
  { id: "11", name: "The view", ch: 2, card: true },
  { id: "12", name: "runc copies itself", ch: 2, plate: "booth", fig: 8, counter: MS(70), lead: 0.6, hold: 0.5 },
  { id: "13", name: "New files, fewer powers", ch: 2, plate: "booth", pencil: false, fig: 9, counter: MS(77) },
  { id: "14", name: "Waiting at the gate", ch: 2, plate: "booth", pencil: false, fig: 10, counter: MS(95) },
  { id: "15", name: "The copy becomes your shell", ch: 2, plate: "booth", pencil: false, fig: 11, counter: MS(98), hold: 0.6 },
  { id: "16", name: "On its own", ch: 3, card: true },
  { id: "17", name: "A tenth of a second", ch: 3, plate: "clock", fig: 12, counter: MS(98), lead: 0.6, hold: 0.3 },
  { id: "18", name: "One Linux, one wall", ch: 3, plate: "hall", fig: 13, counter: MS(98) },
  { id: "19", name: "Its parent is the helper", ch: 3, plate: "relay", fig: 14, counter: MS(98) },
  { id: "20", name: "Exit seven goes back up the line", ch: 3, plate: "relay", fig: 15, counter: END(82), hold: 0.5 },
  { id: "21", name: "An ordinary process", ch: 4, plate: "hall", pencil: false, counter: END(82), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// Within a chapter the relay is one sheet and the camera pans along it; the booth stays put, so
// its frames change softly. The night is the middle chapter here (see src/runtime.js).
export const SEAMS = {
  "02": "cross", "03": "whip",
  "08": "pan", "09": "pan", "10": "pan",
  "13": "cross", "14": "cross", "15": "cross",
  "16": "dawn", "20": "pan", "21": "leak",
};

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
