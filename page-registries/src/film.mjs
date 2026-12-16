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
  hud: "WRITINGS · A TABLE WITH TWO COLUMNS",
  slug: "page-registries-explainer",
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
  // The film's answer, true in every frame: the map only ever gets a list.
  badge: { parts: ["GATES THE MAP HAS SEEN", "0"] },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "two gates", theme: "paper" },
  { n: 1, roman: "I", word: "The table", gloss: "a label, and how to draw it", theme: "paper" },
  { n: 2, roman: "II", word: "Who may write", gloss: "the list is open, the table is not", theme: "paper" },
  { n: 3, roman: "III", word: "The famous gate", gloss: "what the new row did not change", theme: "night" },
  { n: 4, roman: "", word: "two labels", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// The counter follows the picture on screen: of our two gates, how many it draws as a gate. One on the
// real map in 01; none when we start again from the bare list, and none while the label has no row;
// one from the new row on (08). It reaches two only in the close, on our own copy.
const GATES = (n) => ["DRAWN AS A GATE, OF 2", n];
export const FRAMES = [
  { id: "01", name: "Two gates by one shore", ch: 0, counter: GATES(1), lead: 0.9, hold: 0.6 },
  { id: "02", name: "The map gets a list, not a picture", ch: 0, counter: GATES(0), hold: 0.4 },
  { id: "03", name: "I. The table", ch: 1, card: true },
  { id: "04", name: "A label, and how to draw it", ch: 1, counter: GATES(0), hold: 0.4 },
  { id: "05", name: "No row, no gate", ch: 1, counter: GATES(0), hold: 0.6 },
  { id: "06", name: "II. Who may write", ch: 2, card: true },
  { id: "07", name: "Anyone may write in the list", ch: 2, counter: GATES(0), hold: 1.0 },
  { id: "08", name: "One row, thirteen thousand gates", ch: 2, counter: GATES(0), hold: 1.4 },
  { id: "09", name: "III. The famous gate", ch: 3, card: true },
  { id: "10", name: "Two days with the right label", ch: 3, counter: GATES(1), hold: 1.0 },
  { id: "11", name: "The word torii, fifteen times", ch: 3, counter: GATES(1), hold: 0.8 },
  { id: "12", name: "What the map doesn't say", ch: 3, counter: GATES(1), hold: 1.4 },
  { id: "13", name: "When the missing piece matters", ch: 3, counter: GATES(1), hold: 1.3 },
  { id: "14", name: "It looked up two labels", ch: 4, counter: GATES(1), lead: 0.9, hold: 4.2 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "05": "cross" };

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
