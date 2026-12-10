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
export const SAY = [["Quirqy", "Quirky"], ["3D", "three-D"]];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["Quirqy", "quirky"], // the respelling, heard as the word it copies
  ["grey", "gray"], // a spelling variant of the same word
  ["root", "route"], // homophones (ruːt); the line is about the root of the molecule
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "A real repository, replayed as a molecule: each commit lights up the files it changed.",
  "02": "This is Quirqy: explore a repository, its history and the people around it, in 3D.",
  "04": "Paused, each folder is a grey carbon bonded to its parent, and each file an atom hung below it.",
  "05": "A file's name picks its element: code is nitrogen, data oxygen, documents hydrogen, and images, media and fonts sulfur.",
  "06": "Press play, and every folder but the root becomes an enclosure around its atoms and the folders nested inside.",
  "07": "Children pack onto balanced shelves one tier down, and each shell is the tightest ellipsoid around them.",
  "09": "Paste any public GitHub address, no sign-in: Quirqy pins the default branch and walks back up to twenty commits.",
  "10": "Each commit's author takes the root, and gold current runs from them, down through the folders, to every file it changed.",
  "11": "Touches add up: each commit that changes a file makes it glow brighter, on one fixed curve.",
  "12": "Pause on any commit to read its title, the files it changed, and the lines added and removed.",
  "13": "Fifty commits, one molecule. Quirqy: a repository, its history and the people around it, in 3D.",
};
