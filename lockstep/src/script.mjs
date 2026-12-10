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
export const SAY = [];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["bytes", "bites"], // homophones
  ["drones'", "drone's"], // the plural possessive sounds the same
  ["millimetre", "millimeter"], // the transcriber's spelling
  ["resyncs", "resinks"], // homophones (re-sync)
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Up to four players share one physics world, and each tick, what crosses the network is inputs, not positions.",
  "02": "This is Lockstep Arena, a multiplayer physics game built to test deterministic lockstep netcode.",
  "04": "Each player rolls a ball and guards a corner pocket. Every core that drops in costs a life.",
  "05": "Three drones push cores toward the leader's pocket. W, A, S and D roll, and Space dashes.",
  "06": "Five lives, three minutes. The last player standing wins, or the most lives when time runs out.",
  "08": "Each tick, a player's whole say is three bytes, buttons and a direction, sent ahead by a few ticks.",
  "09": "The server gathers each tick's inputs, adds the drones' moves, and sends everyone the same twenty-two byte frame.",
  "10": "Every machine, the server too, steps that frame through the same Jolt physics, to reach the same world.",
  "11": "Every thirty ticks, each player reports a fingerprint of its world. A millimetre off, and a snapshot resyncs everyone.",
  "12": "On the web it plays offline against Bot Tide, yet still builds a frame of inputs every tick.",
  "13": "Inputs, not positions. Lockstep Arena: same inputs, same world.",
};
