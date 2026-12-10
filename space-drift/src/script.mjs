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
export const SAY = [["quirqy", "kwirky"]];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["quirqy", "quirky"], // respelled "kwirky"; the transcriber spells the sound as the word
  ["bytes", "bites"], // homophones
  ["drift's", "drifts"], // the possessive sounds the same
  ["neighbours", "neighbors"], // spelling
  ["coloured", "colored"], // spelling
  ["a hundred and forty-three", "143"], // the transcriber writes the number
  ["its", "it's"], // homophones
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "That planet is a folder of code. Its size comes from its bytes, and we are about to land on it.",
  "02": "This is Space Drift. It turns a folder on your own device into a universe of planets, molecules and atoms.",
  "04": "Choose a folder, or try the built-in sample. Ours holds six public repositories, Space Drift's own among them.",
  "05": "Every Git repository inside becomes a planet, and its width grows with the logarithm of its bytes.",
  "06": "The atlas ranks them by weight. Press Land, and the ship flies itself through the landing ring and down.",
  "08": "Each folder is a molecule. Its files are atoms in rings, largest first, bonded to near neighbours and coloured by kind.",
  "09": "Here is Space Drift's own planet: twelve molecules, a hundred and forty-three atoms, mostly source code.",
  "10": "Press E beside an atom, and the file opens in a read-only reader, straight from your disk.",
  "11": "The map reads names and sizes, never what files hold. While we filmed, every network request fetched only the app itself.",
  "12": "Its header credits agents, and all eleven merged pull requests came from Codex or Cursor branches, or from quirqy.",
  "13": "Space Drift. Your files, in orbit, and still on your own device.",
};
