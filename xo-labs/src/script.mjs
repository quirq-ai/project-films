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
  ["XO", "X O"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["site", "sight"], // a homophone
  ["Coworker", "co worker"],
  ["XO", "exo"], // "X O" said quickly, as in the XO Builders film
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Five globes orbit in the dark, and each opens a section of the site.",
  "02": "This is XO Labs. It builds workspaces for AI agents, and the platform to launch and manage them.",
  "04": "Each globe is a dark sphere. Its icon is sampled into tiny hexagons, lit by a rim and a glow.",
  "05": "Drag to explore. The orbit swings with your pointer, then eases back into its slow turn.",
  "06": "All five circle one tilted ring. A drag adds spin, which fades within a second.",
  "07": "Click a globe, and the orbit turns it to the front. Products: Coworker is the workspace, Swarm the platform.",
  "08": "Every globe opens its own panel: work, products, solutions, notes and videos.",
  "09": "Five globes, five sections. XO Labs: workspaces for AI agents. Drag to explore, then click a globe.",
};
