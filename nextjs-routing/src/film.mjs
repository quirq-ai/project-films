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
  hud: "WRITINGS · NEXT.JS ROUTING",
  slug: "nextjs-routing-explainer",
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
  badge: { parts: ["PAGE FOLDERS THE SERVER READ", "0"] },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "~/click", theme: "paper" },
  { n: 1, roman: "I", word: "When the site was built", gloss: "two steps that need no visitor", theme: "paper" },
  { n: 2, roman: "II", word: "When you saw the link", gloss: "two steps that do not wait for the click", theme: "paper" },
  { n: 3, roman: "III", word: "What it costs", gloss: "twelve pages fetched, one opened", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
export const FRAMES = [
  { id: "01", name: "You click a link", ch: 0, lead: 1.2, hold: 0.7 }, // no number yet: the scene puts a question mark there
  { id: "02", name: "Five steps you would expect", ch: 0, counter: ["STEPS AFTER THE CLICK", 5] },
  { id: "03", name: "Nothing asked, nothing sent", ch: 0, counter: ["STEPS AFTER THE CLICK", 1] },
  { id: "04", name: "I. When the site was built", ch: 1, card: true },
  { id: "05", name: "Folders are addresses", ch: 1, counter: ["STEPS AFTER THE CLICK", 5], hold: 1.4 },
  { id: "06", name: "One search, one table", ch: 1, counter: ["STEPS AFTER THE CLICK", 4], hold: 0.5 },
  { id: "07", name: "Exact addresses come first", ch: 1, counter: ["STEPS AFTER THE CLICK", 4], hold: 1.2 },
  { id: "08", name: "Twelve pages, made once", ch: 1, counter: ["STEPS AFTER THE CLICK", 3], hold: 1.2 },
  { id: "09", name: "We deleted the folders", ch: 1, counter: ["STEPS AFTER THE CLICK", 3], hold: 1.4 },
  { id: "10", name: "II. When you saw the link", ch: 2, card: true },
  { id: "11", name: "Asked before the click", ch: 2, counter: ["STEPS AFTER THE CLICK", 1], hold: 2.4 },
  { id: "12", name: "Keep what is shared, replace the rest", ch: 2, counter: ["STEPS AFTER THE CLICK", 1], hold: 1.2 },
  { id: "13", name: "A thirtieth of a second", ch: 2, counter: ["STEPS AFTER THE CLICK", 1], hold: 1.4 },
  { id: "14", name: "III. What it costs", ch: 3, card: true },
  { id: "15", name: "Twelve fetched, one opened", ch: 3, counter: ["STEPS AFTER THE CLICK", 1], hold: 2.0 },
  { id: "16", name: "New sites ask for less", ch: 3, counter: ["STEPS AFTER THE CLICK", 3], hold: 1.8 },
  { id: "17", name: "A page for right now", ch: 3, counter: ["STEPS AFTER THE CLICK", 4], hold: 2.2 },
  { id: "18", name: "The click only shows it", ch: 4, counter: ["STEPS AFTER THE CLICK", 1], lead: 1.0, hold: 6.2 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "cross", "07": "pan", "16": "cross", "17": "cross" };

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
