// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Pick by ear: render
// one line in several voices (node scripts/kokoro.mjs audition "<line>") and let the requester
// choose. speed is Kokoro's multiplier: lower is calmer.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, acronyms). The captions
// keep the written word; only the text sent to the voice changes. Prove each spelling by
// transcribing it back (node scripts/stt-check.mjs).
export const SAY = [
  ["quirq", "kwirk"],
  ["README", "read me"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["quirq", "quirk"],
  ["README", "read me"],
  ["queue", "cue"], // homophones
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "At most thirty-nine short chat requests at once, then a queue. On this hub, a finding comes with its source.",
  "02": "This is the quirq research hub: research checked against sources, with every topic mapped as published, in research, or proposed.",
  "04": "Each topic is one folder, made from a template: a goal, a guide for the agent, its findings, and the outputs asked for.",
  "05": "Its state is one row in the README: proposed, then researching once the goal is agreed, then published with a verified output.",
  "06": "Every finding names its source and the day it was checked. This topic has twenty-six.",
  "07": "Links to raw results name their commit. Open one, and the file shows the same thirty-nine, from sixty-four users up.",
  "09": "Every pull request runs the check. Then each topic becomes pages, and the index and map are read from its README.",
  "10": "Reports read like a journal, sources at the back, and the app puts every run on one leaderboard.",
  "11": "Each finding, its source, and the day it was checked. The quirq research hub: research, verified.",
};
