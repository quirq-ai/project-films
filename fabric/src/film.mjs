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
  hud: "WRITINGS · HYPERLEDGER FABRIC",
  slug: "fabric-explainer",
};

// The look: "quirq" (dark ground, pink accent, Poppins) or "paper" (the Innernet field
// guide). See src/themes/index.mjs. PALETTE holds the day and night colours (RGB) the runtime
// blends between; the night chapter falls at dusk and the close returns at dawn. To match a
// product's own design tokens, replace PALETTE with them (`link` is the one saturated accent).
export const THEME = "paper";
export const PALETTE = THEMES[THEME].palette;

// The badge carries the film's through-line: the one rule the three companies agree on, true from
// frame 03, where its padlock shuts, to the close.
export const HUD = {
  counter: true,
  badge: { parts: ["RULE", "2 OF 3", "MUST SIGN"], lock: true },
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "one record", theme: "paper" },
  { n: 1, roman: "I", word: "Signed", gloss: "how one sale gets into the record", theme: "paper" },
  { n: 2, roman: "II", word: "Seen", gloss: "what the others can find out", theme: "night" },
  { n: 3, roman: "III", word: "Agreed", gloss: "who sets the rule, and where it stops working", theme: "paper" },
  { n: 4, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene (every scene
// here places its own). Frame names are the chapter titles on qtube and YouTube.
//
// The counter, frame by frame: chapter I counts the signatures put on container 7's two sales;
// chapter II how many know the price; chapter III the signatures on each request. Scenes move it
// on the words (k.counter); the value here is the one the frame ends on.
const SIGNED = (n) => ["SIGNATURES", n];
const KNOW = (n) => ["KNOW THE PRICE", n];
const MEMBERS = (n) => ["COMPANIES", n];
export const FRAMES = [
  { id: "01", name: "Three companies, one record", ch: 0, plate: "quay", fig: 1, pencil: false, counter: MEMBERS(3), lead: 0.6 },
  { id: "02", name: "A copy for each", ch: 0, plate: "quay", fig: 2, pencil: false, counter: MEMBERS(3) },
  { id: "03", name: "Two of three must sign", ch: 0, plate: "copies", fig: 3, pencil: false, counter: MEMBERS(3), hold: 0.5 },
  { id: "04", name: "Signed", ch: 1, card: true },
  { id: "05", name: "A sale starts as a question", ch: 1, plate: "quay", fig: 4, pencil: false, counter: SIGNED(0), lead: 0.6 },
  { id: "06", name: "Two check it, two sign", ch: 1, plate: "desk", fig: 5, pencil: false, counter: SIGNED(2) },
  { id: "07", name: "The same container, sold twice", ch: 1, plate: "twice", fig: 6, pencil: false, counter: SIGNED(4) },
  { id: "08", name: "One list for everyone", ch: 1, plate: "order", fig: 7, pencil: false, counter: SIGNED(4) },
  { id: "09", name: "Three copies, one answer", ch: 1, plate: "verdict", fig: 8, pencil: false, counter: SIGNED(4), hold: 0.5 },
  { id: "10", name: "Seen", ch: 2, card: true },
  { id: "11", name: "Everyone sees the price", ch: 2, plate: "quay", fig: 9, pencil: false, counter: KNOW(4), lead: 0.6 },
  { id: "12", name: "Send a fingerprint instead", ch: 2, plate: "quay", fig: 10, pencil: false, counter: KNOW(2), hold: 0.3 },
  { id: "13", name: "Guessed in four seconds", ch: 2, fig: 11, counter: KNOW(3), hold: 0.5 },
  { id: "14", name: "A pinch of salt", ch: 2, plate: "salt", fig: 12, pencil: false, counter: KNOW(2), hold: 0.3 },
  { id: "15", name: "Agreed", ch: 3, card: true },
  { id: "16", name: "The rule is in the record too", ch: 3, plate: "page", fig: 13, pencil: false, counter: SIGNED(2), lead: 0.6 },
  { id: "17", name: "Two can vote the third out", ch: 3, plate: "page", fig: 14, pencil: false, counter: SIGNED(2) },
  { id: "18", name: "Two can also cheat", ch: 3, plate: "altered", fig: 15, pencil: false, counter: SIGNED(2), hold: 1.6 },
  { id: "19", name: "The quick part", ch: 3, plate: "watch", fig: 16, pencil: false, counter: MEMBERS(3) },
  { id: "20", name: "The hard part", ch: 3, plate: "hard", fig: 17, pencil: false, counter: MEMBERS(3), hold: 0.6 },
  { id: "21", name: "They agree on who must sign", ch: 4, plate: "quay", fig: 18, pencil: false, counter: MEMBERS(3), lead: 0.9, hold: 4.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
// 02, 12 and 17 go on with the sheet before them. The day comes back with chapter III's card
// (src/runtime.js), so the close enters on a light leak instead of a second dawn.
export const SEAMS = { "02": "cross", "12": "pan", "15": "dawn", "17": "pan", "18": "whip", "21": "leak" };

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
