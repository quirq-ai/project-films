// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Pick by ear: render
// one line in several voices (node scripts/kokoro.mjs audition "<line>") and let the requester
// choose. speed is Kokoro's multiplier: lower is calmer.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, acronyms). The captions
// keep the written word; only the text sent to the voice changes. Prove each spelling by
// transcribing it back (node scripts/stt-check.mjs). Respellings are voice specific: Innernet's
// ElevenLabs narrator needed
//   ["Innerpedia", "Innerr-pedia"], ["Innernet", "Inner-net"], ["README", "read me"]
// and plain "Innernet" from Kokoro's bf_lily came back from the transcriber as "In and it".
export const SAY = [
  ["quirq_ai", "kwirk A.I."],
  ["quirqs", "kwirks"],
  ["quirq", "kwirk"],
  ["Next.js", "Next J S"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["quirq", "quirk"],
  ["quirqs", "quirks"],
  ["site", "sight"],
  ["after state", "afterstate"],
  ["agent's", "agents"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Tokens meter what an AI agent consumes. Nothing on the bill says what it delivered.",
  "02": "This is quirq_ai, a cinematic Next.js site for the missing second meter: the quirq.",
  "04": "A quirq is one unit of budget, released only by verified work. A person sets B, and V times B is minted.",
  "05": "Snapshots bracket the work. The checks read the after state, never the agent's report, and their weights score completion V.",
  "06": "On the demo page, a worker that does the work mints its full 400. One that only says it did mints nothing.",
  "07": "Cost is counted all-in: tokens, compute, calls, storage, environment and human time. Divide, and you get cost per quirq.",
  "08": "In the command-line demo, a scripted agent rewrites its own test. A guarded file catches it, and nothing mints.",
  "10": "The site itself is one continuous shot: a single glass ribbon that never unmounts, and every section is a beat.",
  "11": "Scrolling becomes a fractional beat, and fourteen channels blend between poses: cost drains the light, delivery floods it back.",
  "12": "And a page can be one JSON file: beats, poses and choices that the glass performs as you walk it.",
  "13": "quirq_ai. Tokens meter what agents consume; quirqs meter what they deliver.",
};
