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
  hud: "WRITINGS · SHIPPING CHROME",
  slug: "chromium-ci-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. The fix's lime
// is not in it: it belongs to one sheet of paper and lives in src/scenes/_trunk.mjs.
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the clock of the story: the time since the fix was proposed, in hours until it is
// in main and in days from the snapshot on (FACTS.md, "The HUD"). The badge is the viewer's own
// computer: whatever happens to the fix, the cursor goes on blinking there until the release goes
// out. Frame 15 changes its word to QUIET.
export const HUD = {
  counter: true,
  badge: { parts: ["IN YOUR CHROME", "STILL BLINKING"] },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "one fix", theme: "paper" },
  { n: 1, roman: "I", word: "Checked", gloss: "by a person, and by machines", theme: "paper" },
  { n: 2, roman: "II", word: "Released", gloss: "from main to everyone", theme: "paper" },
  { n: 3, roman: "III", word: "Missed", gloss: "how the mistake got in", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const HOURS = (n) => ["HOURS SINCE THE PROPOSAL", n];
const DAYS = (n) => ["DAYS SINCE THE PROPOSAL", n];
export const FRAMES = [
  { id: "01", name: "A cursor where you can't type", ch: 0, fig: 1, counter: HOURS(0), lead: 0.7, hold: 0.9 },
  { id: "02", name: "One shared copy", ch: 0, plate: "trunk-l", fig: 2, counter: HOURS(0), hold: 0.3 },
  { id: "03", name: "The rules are files", ch: 0, plate: "trunk-r", fig: 3, counter: HOURS(0), hold: 0.6 },
  { id: "04", name: "Checked", ch: 1, card: true },
  { id: "05", name: "A second person must agree", ch: 1, plate: "trunk-r", fig: 4, counter: HOURS(0), lead: 0.6, hold: 1.1 },
  { id: "06", name: "Twelve hundred jobs for machines", ch: 1, plate: "machines", fig: 5, counter: HOURS(0), hold: 1.0 },
  { id: "07", name: "The rules travel with the code", ch: 1, plate: "trunk-r", fig: 6, counter: HOURS(0), hold: 0.4 },
  { id: "08", name: "Six days in sixty-seven minutes", ch: 1, plate: "trunk-r", fig: 7, counter: HOURS(0), hold: 1.2 },
  { id: "09", name: "Is the fix to blame?", ch: 1, plate: "trunk-r", fig: 8, counter: HOURS(1), hold: 0.9 },
  { id: "10", name: "Tests that fail at random", ch: 1, plate: "trunk-r", fig: 9, counter: HOURS(1), hold: 0.3 },
  { id: "11", name: "Into main", ch: 1, plate: "trunk-r", fig: 10, counter: HOURS(1), hold: 1.2 },
  { id: "12", name: "Released", ch: 2, card: true },
  { id: "13", name: "A snapshot set aside", ch: 2, plate: "trunk-r", fig: 11, counter: DAYS(2), lead: 0.6, hold: 0.8 },
  { id: "14", name: "The rules come too", ch: 2, plate: "trunk-r", fig: 12, counter: DAYS(2), hold: 1.2 },
  { id: "15", name: "The box goes quiet", ch: 2, plate: "trunk-r", fig: 13, counter: DAYS(2), hold: 1.4 },
  { id: "16", name: "Missed", ch: 3, card: true },
  { id: "17", name: "How the mistake got in", ch: 3, plate: "trunk-r", fig: 14, counter: DAYS(31), lead: 0.6, hold: 0.6 },
  { id: "18", name: "A new rule", ch: 3, plate: "trunk-r", fig: 15, counter: DAYS(39), hold: 1.2 },
  { id: "19", name: "One change into Chrome", ch: 4, plate: "trunk-r", pencil: false, counter: DAYS(39), lead: 0.9, hold: 4.4 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// The trunk stands still from frame to frame, so inside a chapter the cuts are soft.
export const SEAMS = { "03": "cross", "06": "pan", "07": "pan", "08": "pan", "09": "pan", 10: "cross", 11: "pan", 14: "cross", 15: "pan", 18: "cross" };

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
