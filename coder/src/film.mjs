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
  hud: "WRITINGS · CODER",
  slug: "coder-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The badge is what stays true all the way: the server, its workers, the part inside the
// workspace and the command on the laptop are one program, and it keeps everything in one
// database. The counter is Coder's own build_number for my-ws: 0, then 1 (start), then 2 (stop).
export const HUD = {
  counter: true,
  badge: { parts: ["1 PROGRAM", "1 DATABASE"] },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "my-ws", theme: "paper" },
  { n: 1, roman: "I", word: "Morning", gloss: "a row, and who takes it", theme: "paper" },
  { n: 2, roman: "II", word: "Day", gloss: "a workspace that calls home", theme: "paper" },
  { n: 3, roman: "III", word: "Evening", gloss: "nobody is counting", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const BUILDS = (n) => ["BUILDS", n];
export const FRAMES = [
  { id: "01", name: "What happened in between?", ch: 0, plate: "press", counter: BUILDS(0), lead: 0.6, hold: 0.3 },
  { id: "02", name: "One program, one database", ch: 0, plate: "day", pencil: false, counter: BUILDS(0), hold: 0.2 },
  { id: "03", name: "Morning", ch: 1, card: true },
  { id: "04", name: "Three rows, and nothing built", ch: 1, plate: "day", fig: 1, counter: BUILDS(1), lead: 0.6 },
  { id: "05", name: "A bell that is allowed to fail", ch: 1, plate: "day", fig: 2, counter: BUILDS(1) },
  { id: "06", name: "A worker takes the oldest job", ch: 1, plate: "day", fig: 3, counter: BUILDS(1) },
  { id: "07", name: "Twelve ask, none collide", ch: 1, plate: "ask", pencil: false, fig: 4, counter: BUILDS(1), hold: 0.9 },
  { id: "08", name: "Day", ch: 2, card: true },
  { id: "09", name: "A text file says what to make", ch: 2, plate: "crane", pencil: false, fig: 5, counter: BUILDS(1), lead: 0.6 },
  { id: "10", name: "The workspace calls home", ch: 2, plate: "wires", pencil: false, fig: 6, counter: BUILDS(1), hold: 0.5 },
  { id: "11", name: "What you type is never a row", ch: 2, plate: "wires", fig: 7, counter: BUILDS(1), hold: 1.2 },
  { id: "12", name: "Evening", ch: 3, card: true },
  { id: "13", name: "Nobody is counting", ch: 3, plate: "street", pencil: false, fig: 8, counter: BUILDS(1), lead: 0.6, hold: 2.4 },
  { id: "14", name: "Once a minute: whose time is up?", ch: 3, plate: "day", pencil: false, fig: 9, counter: BUILDS(1) },
  { id: "15", name: "The stop is a row too", ch: 3, plate: "day", fig: 10, counter: BUILDS(2) },
  { id: "16", name: "Lose the row, and nobody comes", ch: 3, plate: "day", pencil: false, fig: 11, counter: BUILDS(1) },
  { id: "17", name: "A row that somebody picks up", ch: 4, plate: "press", pencil: false, counter: BUILDS(2), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "cross", "05": "pan", "06": "pan", "11": "pan", "15": "pan" };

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
