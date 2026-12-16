// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is
// the series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each one is proved by transcribing it back
// (node scripts/stt-check.mjs).
export const SAY = [
  ["astryx-base", "Astrix base"],
  ["Astryx", "Astrix"],
  ["Quirq", "Kwirk"],
  ["shadcn", "shad C N"],
  // 11: "live" as in "alive". Before "in" the voice said it as in "to live"; the hyphen stops that,
  // and the hearing check still finds the word "live" and its time.
  ["live in its", "live- in its"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote]. "Astrix" in every spelling tried (Astrix,
// Astricks, Ass-tricks, Ast-rix, Astryx) comes back as "asterisk" or "Asterix": the
// transcriber has no such word and picks the nearest one it knows.
export const ACCEPT = [
  ["Quirq", "quirk"],
  ["Astryx", "asterisk"],
  ["Astryx", "asterix"],
  ["shadcn", "shad cn"],
  ["a hundred and sixty-six", "166"],
  ["kanban", "canban"],
  ["prerendered", "pre rendered"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "One command, and this whole dashboard becomes a page in your own app.",
  "02": "This is Quirq UI: Meta's open source Astryx components, blocks and page templates, served as a shadcn registry.",
  "04": "A hundred and sixty-six components, in eleven categories. Each installs as a thin wrapper you are free to change.",
  "05": "Six hundred and fifty-nine blocks are ready-made compositions, like this two-month calendar, each with a live preview and its code.",
  "06": "And fifty-five page templates, from dashboards and kanban boards to chat and checkout, each installed as its own route.",
  "08": "Behind every install is one small JSON file. It carries the source code itself, and a link to astryx-base.",
  "09": "The CLI follows that link, installs the design system the first time, then writes each file where its kind belongs.",
  "10": "Only four items are written by hand. One script reads the installed Astryx packages and generates all the rest.",
  "11": "The docs site reads the same catalog. Every page is prerendered, and every preview runs live in its own frame.",
  "12": "Pick a component, a block, or a whole page. Quirq UI: one command, and the code is yours.",
};
