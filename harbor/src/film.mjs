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
  hud: "WRITINGS · HARBOR",
  slug: "harbor-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The counter is the number of bytes on the registry's disk, from the model run (lab/out.txt).
// It does not move for either delete, which is the film's point. The badge is true from the
// first frame to the last: every push is written down twice.
export const HUD = {
  counter: true,
  badge: { parts: ["EVERY PUSH", "2", "RECORDS"] },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "still full?", theme: "paper" },
  { n: 1, roman: "I", word: "Written down twice", gloss: "once on the disk, once in a database", theme: "paper" },
  { n: 2, roman: "II", word: "Deleted, and still there", gloss: "one copy, two deletes", theme: "paper" },
  { n: 3, roman: "III", word: "The night round", gloss: "the job that clears the disk", theme: "night" },
  { n: 4, roman: "", word: "the answer", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// Frame names are the chapter titles on qtube and YouTube.
const DISK = (n) => ["BYTES ON THE DISK", n];
const PUSHED = DISK(49675888);
const COPIED = DISK(49676172); // the copy adds four 71 byte links, and no byte of the image
const CLEARED = DISK(426); // six of the links stay behind
// The last frame goes back to the opening's case, so its counter does too.
export const FRAMES = [
  { id: "01", name: "Deleted, and the disk is still full", ch: 0, counter: PUSHED, lead: 0.6, hold: 1.2 },
  { id: "02", name: "One image, called beacon", ch: 0, counter: PUSHED },
  { id: "03", name: "Written down twice", ch: 1, card: true },
  { id: "04", name: "A push is four files", ch: 1, counter: PUSHED, lead: 0.6 },
  { id: "05", name: "Each file is named by its own bytes", ch: 1, counter: PUSHED },
  { id: "06", name: "What a fingerprint cannot say", ch: 1, counter: PUSHED },
  { id: "07", name: "So it is written again, as rows", ch: 1, counter: PUSHED, hold: 0.5 },
  { id: "08", name: "Harbor answers from the rows", ch: 1, counter: PUSHED },
  { id: "09", name: "Deleted, and still there", ch: 2, card: true },
  { id: "10", name: "A copy is only more rows", ch: 2, counter: COPIED, lead: 0.6 },
  { id: "11", name: "Counted twice, stored once", ch: 2, counter: COPIED, hold: 1.0 },
  { id: "12", name: "A delete takes the rows", ch: 2, counter: COPIED, hold: 1.0 },
  { id: "13", name: "Someone else still uses the files", ch: 2, counter: COPIED },
  { id: "14", name: "Nobody uses them, and they stay", ch: 2, counter: COPIED, hold: 1.0 },
  { id: "15", name: "The night round", ch: 3, card: true },
  { id: "16", name: "Does any project still claim it?", ch: 3, counter: COPIED, lead: 0.6 },
  { id: "17", name: "Nothing touched in the last two hours", ch: 3, counter: COPIED, hold: 0.8 },
  { id: "18", name: "Nobody starts it for you", ch: 3, counter: COPIED, hold: 0.6 },
  { id: "19", name: "The files go", ch: 3, counter: CLEARED, hold: 2.0 },
  { id: "20", name: "The limit: a row is not proof", ch: 3, counter: CLEARED },
  { id: "21", name: "Twice: as files, and as rows", ch: 4, counter: PUSHED, lead: 0.9, hold: 4.4 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// Inside a chapter the quay stays where it is from frame to frame, so those cuts are soft: the
// crates must not seem to move.
export const SEAMS = Object.fromEntries(["05", "06", "07", "08", "11", "12", "13", "14", "17", "18", "19", "20"].map((id) => [id, "cross"]));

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
