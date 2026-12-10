// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names). The captions keep the
// written word; only the text sent to the voice changes. Each spelling was proved by
// transcribing it back (node scripts/stt-check.mjs). Respellings are voice specific.
export const SAY = [
  ["quirq", "kwirk"],
  ["qq", "Q-Q"],
  ["xo", "ex-oh"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  // "kwirk" is how quirq is said; the transcriber spells the sound as the word
  ["quirq", "quirk"],
  // the same word, spelled the American way
  ["labelled", "labeled"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Pick a command, and this terminal plays back what it printed in a real run.",
  "02": "This is quirq docs: qq and xo, one command at a time.",
  "04": "A script ran each recorded command for real in a throwaway account, keeping every line and its timing.",
  "05": "Every command is labelled: sixteen real runs, twenty against a stand-in server, ten written from source.",
  "06": "Or type one. Known commands play back; anything else runs nowhere, and gets a suggestion.",
  "07": "Typing is trimmed and looked up among sixty accepted forms. A miss runs nothing; it only suggests.",
  "09": "A journey sets five steps, from getting a repo to running it, beside one recorded run. Each replays, then ticks off.",
  "10": "Steps point into one recording, and no wait runs past a second and a half: forty-one seconds of tests replay in six.",
  "11": "Around the terminals: twenty-two pages in two sections, qq and xo.",
  "12": "Pick a command, or type one. quirq docs: qq and xo, one command at a time.",
};
