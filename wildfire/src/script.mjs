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
export const SAY = [["Dijkstra", "Dike-struh"], ["upwind", "up-wind"]];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["south-west", "southwest"],
  ["behaviour", "behavior"],
  ["fire's", "fires"],
  ["metres", "meters"],
  ["264", "2 hundred 64"],
  ["180", "1 hundred 80"],
  ["Dijkstra", "Dijkstras"],
  ["upwind", "up wind"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "A fire starts at two in the afternoon, with a south-west wind behind it. Where will its edge be by midnight?",
  "02": "This is Wildfire Spread: a fire-behaviour model that maps a fire's spread, hour by hour.",
  "04": "Drag the timeline back to the first spark or on to the next afternoon, with each past hour traced as a faint line.",
  "05": "Flare-ups are found where burning cells gather, and each one keeps its number as it moves across the hills.",
  "06": "Drop a spot fire just upwind of the lookout, and the flames reach it before seven tonight, not after five tomorrow.",
  "07": "Cut a line along the valley road, and the model solves again: the fire no longer reaches Quarry Road's sixty-eight homes.",
  "09": "Underneath are 264 by 180 cells of thirty metres. One Dijkstra sweep gives each the earliest minute fire can reach it.",
  "10": "Each step takes its distance over a speed: the fuel's own rate, slowed by damp, pushed by wind and slope.",
  "11": "So the edge at any minute is a contour of those numbers, and scrubbing is exact and instant.",
  "12": "Every cell, its minute. Every hour, one drag away. Wildfire Spread: a fire's spread, hour by hour.",
};
