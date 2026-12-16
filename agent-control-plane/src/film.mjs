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
  hud: "WRITINGS · ONE DOOR, FOUR AGENTS",
  slug: "agent-control-plane-explainer",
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
  // The one question every agent got, and the calculator after them (lab/out.txt).
  badge: { parts: ["ONE QUESTION", "17 × 23"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "four agents", theme: "paper" },
  { n: 1, roman: "I", word: "No names", gloss: "what the app may not know", theme: "paper" },
  { n: 2, roman: "II", word: "There and back", gloss: "one question, four times", theme: "paper" },
  { n: 3, roman: "III", word: "The fifth", gloss: "something that isn't an agent", theme: "night" },
  { n: 4, roman: "", word: "one door", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// The counter is how many have answered the question in the lab: the four agents by frame 11, the
// calculator in frame 14.
const ANSWERS = (n) => ["ANSWERS", n];
export const FRAMES = [
  { id: "01", name: "How can one app talk to four agents?", ch: 0, counter: ANSWERS(0), lead: 0.6, hold: 0.4 },
  { id: "02", name: "One small question", ch: 0, fig: 1, counter: ANSWERS(0), hold: 0.4 },
  { id: "03", name: "Write all their names into the app?", ch: 0, fig: 2, counter: ANSWERS(0), hold: 0.5 },
  { id: "04", name: "No names", ch: 1, card: true },
  { id: "05", name: "The core may not name an agent", ch: 1, fig: 3, counter: ANSWERS(0), lead: 0.6, hold: 0.4 },
  { id: "06", name: "A card says who each one is", ch: 1, fig: 4, counter: ANSWERS(0), hold: 0.4 },
  { id: "07", name: "A translator does the talking", ch: 1, fig: 5, counter: ANSWERS(0), hold: 0.3 },
  { id: "08", name: "One door, and a label", ch: 1, fig: 6, counter: ANSWERS(0), hold: 0.6 },
  { id: "09", name: "There and back", ch: 2, card: true },
  { id: "10", name: "One question, four ways to ask it", ch: 2, fig: 7, counter: ANSWERS(0), lead: 0.6, hold: 0.8 },
  { id: "11", name: "Four ways to answer, one number", ch: 2, fig: 8, counter: ANSWERS(4), hold: 0.6 },
  { id: "12", name: "The fifth", ch: 3, card: true },
  { id: "13", name: "Plug in a calculator", ch: 3, fig: 9, counter: ANSWERS(4), lead: 0.6, hold: 0.4 },
  { id: "14", name: "Nothing in the core had changed", ch: 3, fig: 10, counter: ANSWERS(5), hold: 0.9 },
  { id: "15", name: "A test keeps the names out", ch: 3, fig: 11, counter: ANSWERS(5), hold: 2.2 },
  { id: "16", name: "The differences only moved", ch: 3, fig: 12, counter: ANSWERS(5), hold: 0.5 },
  { id: "17", name: "One door, and a translator each", ch: 4, counter: ANSWERS(5), lead: 0.9, hold: 4.2 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// The cabinet, the wall and the rooms stay in one place, so the frames that share them change softly.
export const SEAMS = {
  "02": "cross", "06": "cross", "07": "cross", "08": "cross",
  "11": "cross", "14": "cross", "15": "cross", "16": "cross",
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
