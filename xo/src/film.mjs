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
  hud: "XO CLI · FIELD GUIDE",
  slug: "xo-explainer",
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
  badge: null, // e.g. { parts: ["LOCAL", "0 B", "SENT"], lock: true }
};

// Chapter 0 is the open and the last chapter is the close. `word` labels the ruler station
// and the card; `theme: "night"` on one chapter makes the dusk and dawn turns.
export const CHAPTERS = [
  { n: 0, roman: "", word: "xo 0.1.0", theme: "paper" },
  { n: 1, roman: "I", word: "Sign in once", gloss: "browser · key · one file", theme: "paper" },
  { n: 2, roman: "II", word: "Spaces", gloss: "repos · kinds · invites", theme: "paper" },
  { n: 3, roman: "", word: "fin", theme: "paper" },
];

// One entry per frame, in order. card: a silent chapter card (built by the engine).
// plate: the engraved plate the scene draws on (assets/plates/<id>.svg). fig: plate number.
// counter: the HUD running index. lead / tail / hold tune the pauses around the line.
// pencil: false drops the pencil mark the engine plays at the start of a plate scene.
// The HUD index is a true number from the code for each stretch (FACTS.md): the 21 commands
// `xo --help` lists, the 300 seconds xo login waits for the browser, the 90 days a
// browser-login key works, the 100 requests the status page keeps, the 10 projects a space
// holds, the 7 kinds a space can be made as on XO, the 20 invites that can wait in one list.
// Scenes 04, 05, 07, 09, 10 and 11 move it on the word that names it (k.counter).
const CMDS = ["COMMANDS", 21];
const WAIT = ["WAIT · SECONDS", 300];
const DAYS = ["KEY · DAYS", 90];
const KEPT = ["REQUESTS · KEPT", 100];
const REPOS = ["REPOS · PER SPACE", 10];
const KINDS = ["SPACE · KINDS", 7];
const INV = ["INVITES · AT MOST", 20];
export const FRAMES = [
  { id: "01", name: "Nothing saved", ch: 0, counter: CMDS, lead: 0.6 },
  { id: "02", name: "This is xo", ch: 0, counter: CMDS, hold: 0.4 },
  { id: "03", name: "Chapter I", ch: 1, card: true },
  { id: "04", name: "The browser", ch: 1, plate: "login", fig: 1, counter: WAIT, lead: 0.6 },
  { id: "05", name: "The key", ch: 1, plate: "login", fig: 1, counter: DAYS, pencil: false },
  { id: "06", name: "One file", ch: 1, plate: "keyfile", fig: 2, counter: DAYS },
  { id: "07", name: "The status page", ch: 1, fig: 3, counter: KEPT },
  { id: "08", name: "Chapter II", ch: 2, card: true },
  { id: "09", name: "A space", ch: 2, plate: "space", fig: 4, counter: REPOS, lead: 0.6 },
  { id: "10", name: "A kind", ch: 2, fig: 5, counter: KINDS },
  { id: "11", name: "An invite", ch: 2, plate: "share", fig: 6, counter: INV },
  { id: "12", name: "Accept", ch: 2, fig: 7, counter: INV },
  { id: "13", name: "Close", ch: 3, counter: CMDS, lead: 1.0, hold: 3.0 },
];

// The cut into a frame, by frame id. Default is "chroma" (a chromatic spike). Others:
// "whip" (a stronger spike), "pan" (a camera move across one sheet), "cross" (a soft
// flicker), "dusk" / "dawn" (the night turns). Cards that stay on paper enter on a light leak.
export const SEAMS = { "02": "cross", "05": "pan" };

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
