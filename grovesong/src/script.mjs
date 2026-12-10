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
  ["Grovesong", "grove song"], // the name as two words, as it is said
  ["230", "2 hundred 30"], // said "two hundred thirty"
  ["every one", "everyone"], // the transcriber joins the two words
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Click a tree, and it sings. Every tree on this tiny planet plays a note of its own.",
  "02": "This is Grovesong: 230 trees on a planet you can walk, and no two of them sound alike.",
  "04": "Nine regions share the planet, twenty-five or twenty-six trees each, and every region plays one instrument.",
  "05": "None of these sounds is recorded. Each voice is built as you play, from oscillators, noise and plucked strings.",
  "06": "Walk around the planet, and as you cross a border, the new region names itself and its instrument.",
  "08": "In each region, the tallest tree sings lowest, and every shorter tree climbs one step of D major pentatonic.",
  "09": "Two trees in Bell Hollow: the tall one rings low, the short one high, and each lights up with its note.",
  "10": "Open the composer, tap trees in the order you want, up to thirty-two, and play them back.",
  "11": "It plays one tree per beat, ninety-six to the minute, booking each note on the audio clock just ahead, then loops.",
  "12": "Grovesong: a tiny planet, 230 trees, and a note waiting in every one.",
};
