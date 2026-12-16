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
  hud: "WRITINGS · ONE LIVE ROOM",
  slug: "liveblocks-for-xo-space-explainer",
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
  // True in every frame, the ones with two lists too: only XO Space writes in the file (FACTS.md, 02).
  badge: { parts: ["THE FILE", "ONE PEN"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "two answers", theme: "paper" },
  { n: 1, roman: "I", word: "The room", gloss: "say it once", theme: "paper" },
  { n: 2, roman: "II", word: "Two lists", gloss: "one too many", theme: "paper" },
  { n: 3, roman: "III", word: "Closing time", gloss: "the free month is over", theme: "night" },
  { n: 4, roman: "", word: "one mirror", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// The counter is the question, counted: of Nina, Tom and the three agents, how many have the poster as the
// file has it. Four while Nina's screen is behind. Three after she turns the board, because the agents go by
// the file. Five when the board is a mirror.
const SAME = (n) => ["ON THE SAME PAGE, OUT OF 5", n];
export const FRAMES = [
  { id: "01", name: "Same list, two answers", ch: 0, counter: SAME(4), lead: 0.6, hold: 0.4 },
  { id: "02", name: "One file, one pen", ch: 0, counter: SAME(4), hold: 0.4 },
  { id: "03", name: "Each screen has its own clock", ch: 0, counter: SAME(4), hold: 0.8 },
  { id: "04", name: "The room", ch: 1, card: true },
  { id: "05", name: "Say it once, to everyone", ch: 1, counter: SAME(4), lead: 0.6, hold: 0.3 },
  { id: "06", name: "Only a proposal, so we built one", ch: 1, counter: SAME(4), hold: 0.4 },
  { id: "07", name: "One board, and everyone sees it turn", ch: 1, counter: SAME(5), hold: 1.0 },
  { id: "08", name: "Two lists", ch: 2, card: true },
  { id: "09", name: "Nina turns the board", ch: 2, counter: SAME(3), lead: 0.6, hold: 0.4 },
  // the take of 10 has 1.2 s of silence put in after "starts": 1.76 s of quiet in all. The take without it is in
  // .hyperframes/takes/. Voice the line again and the quiet has to be put in again.
  { id: "10", name: "Everyone agrees, and nobody starts", ch: 2, counter: SAME(3), hold: 1.0 },
  { id: "11", name: "The board becomes a mirror", ch: 2, counter: SAME(3), hold: 0.9 },
  { id: "12", name: "Leave a note instead", ch: 2, counter: SAME(5), hold: 0.8 },
  { id: "13", name: "Closing time", ch: 3, card: true },
  { id: "14", name: "The room would be rented", ch: 3, counter: SAME(5), lead: 0.6, hold: 1.4 },
  { id: "15", name: "The room goes dark, the work goes on", ch: 3, counter: SAME(5), hold: 1.4 },
  { id: "16", name: "One room to watch in, one pen", ch: 4, counter: SAME(5), lead: 0.9, hold: 4.6 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// 10 and 11 stand in the same hall as the frame before them, so they come in softly.
export const SEAMS = { "10": "cross", "11": "cross" };

export const CARD_DUR = 3.0; // a card has two lines to read; at 2.6 the second is up for 1.7 s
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
