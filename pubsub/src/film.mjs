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
  hud: "WRITINGS · PUBLISH AND SUBSCRIBE",
  slug: "pubsub-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The badge says what stays true all the way: one listener of the three is slow. The counter is
// what the middle holds for it, taken from the lab (FACTS.md): it climbs, and falls to 0 when a
// pile is thrown away. From chapter II on there is no pile, so the label changes with the question.
export const HUD = {
  counter: true,
  badge: { parts: ["LISTENERS", "1 OF 3", "SLOW"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "kettle sold", theme: "paper" },
  { n: 1, roman: "I", word: "The pile", gloss: "a copy for every listener", theme: "paper" },
  { n: 2, roman: "II", word: "The plan", gloss: "write it down once", theme: "paper" },
  { n: 3, roman: "III", word: "No middle", gloss: "nobody to hold it", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const PILE = (n) => ["HELD FOR THE REPORT", n];
export const FRAMES = [
  { id: "01", name: "One of them is slow", ch: 0, counter: PILE(0), lead: 0.6, hold: 0.3 },
  { id: "02", name: "A shop says it once", ch: 0, counter: PILE(0), hold: 0.45 },
  { id: "03", name: "Two keep up, one stops", ch: 0, counter: PILE(1), hold: 0.5 },
  { id: "04", name: "The copies pile up", ch: 0, counter: PILE(17298), lead: 0.8, hold: 0.5 },
  { id: "05", name: "The pile", ch: 1, card: true },
  { id: "06", name: "Redis cuts it off", ch: 1, counter: PILE(32286), lead: 0.6 },
  { id: "07", name: "Thirty-two thousand sales, gone", ch: 1, counter: PILE(0), hold: 0.6 },
  { id: "08", name: "NATS slows the shop", ch: 1, counter: PILE(50600) },
  { id: "09", name: "Twenty times slower, for one listener", ch: 1, counter: PILE(0) },
  { id: "10", name: "Postgres cuts nobody off", ch: 1, counter: PILE(260001) },
  { id: "11", name: "The sale it would not save", ch: 1, counter: PILE(1048501), hold: 0.6 },
  { id: "12", name: "The bill keeps moving", ch: 1, counter: PILE(1048501), hold: 0.65 },
  { id: "13", name: "The plan", ch: 2, card: true },
  { id: "14", name: "Write it down once", ch: 2, counter: ["WRITTEN IN THE LOG", 5002], lead: 0.6 },
  { id: "15", name: "A bookmark, not a pile", ch: 2, counter: ["THE REPORT IS BEHIND BY", 45001] },
  { id: "16", name: "Slow, or crashed?", ch: 2, counter: ["TAKEN, NOT DONE", 1], hold: 0.3 },
  { id: "17", name: "Lent, not given", ch: 2, counter: ["TIMES THE KETTLE WENT OUT", 2] },
  { id: "18", name: "Seven days, and rent", ch: 2, counter: ["DAYS UNREAD", 7], hold: 0.4 },
  { id: "19", name: "No middle", ch: 3, card: true },
  { id: "20", name: "Neighbours telling neighbours", ch: 3, counter: ["HELD IN THE MIDDLE", 0], lead: 0.6, hold: 0.45 },
  { id: "21", name: "A small pile, then drop the rest", ch: 3, counter: ["HELD FOR A SLOW NEIGHBOUR", 32], hold: 0.4 },
  { id: "22", name: "Somebody has to pay", ch: 4, counter: ["BILLS", 6], lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// Here the distance changes, not the place: a pan where the next frame is further along the same
// sheet (the desks at the end of the pipes, the bookmark in the same log, the village at night),
// a whip where the middle acts on its own (Redis cuts the line, a sale is refused).
export const SEAMS = { "02": "cross", "03": "pan", "07": "whip", "11": "whip", "12": "cross", "15": "pan", "17": "cross", "21": "pan" };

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
