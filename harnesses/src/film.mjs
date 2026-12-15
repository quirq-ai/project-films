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
  hud: "WRITINGS · THE HARNESS",
  slug: "harnesses-explainer",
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
  badge: { parts: ["SAME JOB", "SAME", "MODEL"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "ten agents", theme: "paper" },
  { n: 1, roman: "I", word: "What it sees", gloss: "the letter the model is sent", theme: "paper" },
  { n: 2, roman: "II", word: "What it may do", gloss: "the answer, and who lets it through", theme: "paper" },
  { n: 3, roman: "III", word: "What you pay for", gloss: "everything, sent again at every step", theme: "night" },
  { n: 4, roman: "", word: "one model", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
// The counter follows the longest letter of frame 06: 18 pages, then given again, and again.
const PAGES = (n) => [n ? "LONGEST · PAGES SENT" : "PAGES SENT", n];
export const FRAMES = [
  { id: "01", name: "Ten agents, one model", ch: 0, plate: "agents", counter: PAGES(0), lead: 0.6, hold: 0.2 },
  { id: "02", name: "Six did it, four did not", ch: 0, fig: 1, counter: PAGES(0), hold: 0.4 },
  { id: "03", name: "It is not the model", ch: 0, plate: "instrument", fig: 2, counter: PAGES(0), hold: 0.4 },
  { id: "04", name: "What it sees", ch: 1, card: true },
  { id: "05", name: "The harness writes a letter", ch: 1, plate: "inside", fig: 3, counter: PAGES(0), lead: 0.6 },
  { id: "06", name: "One page, or eighteen", ch: 1, plate: "piles", fig: 4, counter: PAGES(0), hold: 0.4 },
  { id: "07", name: "Notes that never arrive", ch: 1, fig: 5, counter: PAGES(18) },
  { id: "08", name: "What it may do", ch: 2, card: true },
  { id: "09", name: "The model can only ask", ch: 2, plate: "inside", fig: 6, counter: PAGES(18), lead: 0.6 },
  { id: "10", name: "Ten ways to ask", ch: 2, fig: 7, counter: PAGES(18), hold: 0.4 },
  { id: "11", name: "Six say yes, four hold back", ch: 2, plate: "gates", fig: 8, counter: PAGES(18), hold: 0.4 },
  { id: "12", name: "What you pay for", ch: 3, card: true },
  { id: "13", name: "It forgets between steps", ch: 3, plate: "instrument", fig: 9, counter: PAGES(18), lead: 0.6 },
  { id: "14", name: "Fifty-five pages for one line", ch: 3, plate: "totals", fig: 10, counter: PAGES(36), hold: 0.5 },
  { id: "15", name: "What this test cannot say", ch: 3, plate: "balance", fig: 11, counter: PAGES(55), lead: 0.6, hold: 0.8 },
  { id: "16", name: "The harness decides", ch: 4, plate: "instrument", pencil: false, counter: PAGES(55), lead: 0.8, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "cross", "03": "cross", "06": "pan", "10": "pan", "15": "cross" };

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
