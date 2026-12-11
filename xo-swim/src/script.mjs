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
  ["xo-swim", "X O swim"],
  ["XO", "X O"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
// "X O swim" is said "ex-oh swim"; the transcriber writes the brand its own way ("Exo Swim",
// "Exoswim", "XOSpace's").
export const ACCEPT = [
  ["xo swim", "exoswim"],
  ["xo", "exo"],
  ["xo space's", "xospace's"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Many agents, many projects, one person. The scarce thing isn't compute. It's your attention.",
  "02": "xo-swim is XO Space's web UI, built around one idea: protect that attention.",
  "04": "Home shows your next move and what it costs you, then up to two more.",
  "05": "Quick asks come first, then whatever unblocks the most agent work per second of yours. Small asks that block nobody wait.",
  "06": "One decision at a time, with its evidence. Saying no is as easy as saying yes.",
  "07": "Every decision can be undone for three seconds. Destructive ones must be held down, and always come last.",
  "08": "Start new work here, and aim it at a project with an at sign.",
  "09": "No build step: plain HTML and modules, and one small Python server guarding the API.",
  "10": "Many agents, one person. xo-swim: only what is worth your time.",
};
