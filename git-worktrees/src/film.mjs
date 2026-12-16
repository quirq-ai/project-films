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
  hud: "WRITINGS · GIT WORKTREES",
  slug: "git-worktrees-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is what the film changes: five agents at one desk, then one at each. The badge is
// what never changes: there is one history, in the one folder and with five desks.
export const HUD = {
  counter: true,
  badge: { parts: ["HISTORY", "1", "FOR ALL"], lock: false },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "five jobs", theme: "paper" },
  { n: 1, roman: "I", word: "One desk", gloss: "five agents in one folder", theme: "paper" },
  { n: 2, roman: "II", word: "Five desks", gloss: "around one history", theme: "paper" },
  { n: 3, roman: "III", word: "What they still share", gloss: "the branches, a pile, and the work itself", theme: "night" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: names the drawing a frame draws on, and gives it the pencil's sound. fig: its number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// Frame names are the chapter titles on qtube and YouTube.
const AT = (n) => ["AGENTS PER DESK", n];
export const FRAMES = [
  { id: "01", name: "Five agents, one project", ch: 0, plate: "one-desk", counter: AT(5), lead: 0.7, hold: 0.85 },
  { id: "02", name: "Five jobs, five files", ch: 0, counter: AT(5), hold: 0.3 },
  { id: "03", name: "One desk", ch: 1, card: true },
  { id: "04", name: "All five on one branch", ch: 1, fig: 1, counter: AT(5), lead: 0.6, hold: 1.3 },
  { id: "05", name: "Four out of five in the wrong place", ch: 1, fig: 2, counter: AT(5), hold: 1.6 },
  { id: "06", name: "Papers, a tray and a sign", ch: 1, plate: "big-desk", fig: 3, counter: AT(5), hold: 1.2 },
  { id: "07", name: "Being careful isn't enough", ch: 1, fig: 4, counter: AT(5), hold: 3.0 },
  { id: "08", name: "Five desks", ch: 2, card: true },
  { id: "09", name: "The history was never the trouble", ch: 2, plate: "copies", fig: 5, counter: AT(1), lead: 0.6, hold: 1.3 },
  { id: "10", name: "Another desk: a worktree", ch: 2, plate: "pair", fig: 6, counter: AT(1), hold: 2.0 },
  { id: "11", name: "Every commit where it belongs", ch: 2, fig: 7, counter: AT(1), hold: 2.2 },
  { id: "12", name: "What they still share", ch: 3, card: true },
  { id: "13", name: "One branch, one desk", ch: 3, fig: 8, counter: AT(1), lead: 0.6, hold: 2.6 },
  { id: "14", name: "One pile for all five", ch: 3, plate: "pile", fig: 9, counter: AT(1), hold: 3.2 },
  { id: "15", name: "Joined, and broken", ch: 3, fig: 10, counter: AT(1), hold: 3.4 },
  { id: "16", name: "One history, a desk for each", ch: 4, counter: AT(1), lead: 0.9, hold: 4.5 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// The room stays where it is, so a frame that goes on in the same room comes in on "cross".
export const SEAMS = { "02": "cross", "05": "cross", "11": "cross", "14": "cross" };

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
