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
  hud: "WRITINGS · KAFKA",
  slug: "kafka-explainer",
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
// The counter is the number of machines whose list holds our message. The badge is true in
// every frame: nothing Kafka says here waits for a disk.
export const HUD = {
  counter: true,
  badge: { parts: ["DISK", "NOT", "PROMISED"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "I have it", theme: "paper" },
  { n: 1, roman: "I", word: "The list", gloss: "what Kafka does with your message", theme: "paper" },
  { n: 2, roman: "II", word: "The copies", gloss: "what the answer waits for", theme: "paper" },
  { n: 3, roman: "III", word: "The reader", gloss: "what the answer leaves out", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const HELD = (n) => ["COPIES", n];
export const FRAMES = [
  { id: "01", name: "What did Kafka just promise?", ch: 0, plate: "desk", counter: HELD(1), lead: 0.6, hold: 0.3 },
  { id: "02", name: "Not that it is saved", ch: 0, counter: HELD(1), hold: 0.2 },
  { id: "03", name: "The list", ch: 1, card: true },
  { id: "04", name: "On the end, with a number", ch: 1, plate: "near", fig: 1, counter: HELD(1), lead: 0.6 },
  { id: "05", name: "Nothing in it ever changes", ch: 1, plate: "near", fig: 2, counter: HELD(1), pencil: false },
  { id: "06", name: "The newest part is only in memory", ch: 1, plate: "desk", fig: 3, counter: HELD(1) },
  { id: "07", name: "Fifteen thousand messages, one save", ch: 1, plate: "vault", fig: 4, counter: HELD(1) },
  { id: "08", name: "A crash is fine, a power cut is not", ch: 1, plate: "desk", fig: 5, counter: HELD(1) },
  { id: "09", name: "The copies", ch: 2, card: true },
  { id: "10", name: "Three machines, one list", ch: 2, plate: "three", fig: 6, counter: HELD(1), lead: 0.6 },
  { id: "11", name: "Asking for one means having zero", ch: 2, plate: "three", fig: 7, counter: HELD(1), pencil: false },
  { id: "12", name: "Every copy has it, so Kafka answers", ch: 2, plate: "three", fig: 8, counter: HELD(3), pencil: false, hold: 1.2 },
  { id: "13", name: "One frozen copy, nine silent seconds", ch: 2, plate: "one", fig: 9, counter: HELD(3), pencil: false, hold: 0.9 },
  { id: "14", name: "The fewest that will do", ch: 2, plate: "dials", fig: 10, counter: HELD(3), hold: 0.8 },
  { id: "15", name: "The edge of the promise", ch: 2, plate: "three", fig: 11, counter: HELD(3), pencil: false, hold: 0.6 },
  { id: "16", name: "The reader", ch: 3, card: true },
  { id: "17", name: "A reader keeps its own place", ch: 3, plate: "reader", fig: 12, counter: HELD(3), lead: 0.6, hold: 0.4 },
  { id: "18", name: "One crash, the work done twice", ch: 3, plate: "reader", fig: 13, counter: HELD(3), pencil: false, hold: 1.0 },
  { id: "19", name: "Both count, or neither", ch: 3, plate: "joined", fig: 14, counter: HELD(3), hold: 1.4 },
  { id: "20", name: "Twenty inside, twenty-seven outside", ch: 3, plate: "tally", fig: 15, counter: HELD(3), hold: 1.2 },
  { id: "21", name: "Enough machines, in memory", ch: 4, plate: "three", counter: HELD(3), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "05": "cross", "11": "cross", "12": "cross", "13": "cross", "18": "cross" };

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
