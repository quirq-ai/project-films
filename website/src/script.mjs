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
  // quirq.dev first, so the plain rule below does not split it.
  ["quirq.dev", "kwirk dot dev"],
  ["quirq", "kwirk"],
  ["Vercel", "Ver-sell"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["quirq", "quirk"],
  // "quirq.dev" said as "kwirk dot dev", written down word for word.
  ["quirq", "quirk dot"],
  ["colour", "color"],
  // Homophones: the transcriber's spelling of the same sound.
  ["docs", "docks"],
  ["dock", "doc"],
  ["site", "sight"],
  // Vercel respelled "Ver-sell" (in SAY); the transcriber spells that sound "Vercell" here.
  ["Vercel's", "Vercell's"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Seventeen icons on a quiet desktop, each a quirq repository with a website.",
  "02": "This is quirq.dev, the quirq home base: all fifty-eight public repositories, in one place.",
  "04": "The list comes live from GitHub. Each repository gets a glyph and a colour; those with a website become icons.",
  "05": "Click Docs, and its site opens in a window. The dock counts it.",
  "06": "Each address is one window: new ones open on top, open ones come forward, and refused frames offer a new tab.",
  "07": "Open another, and the two share the row. The dock keeps Home, Projects and search a click away.",
  "08": "Every push to main is built and tested, and Vercel's GitHub app puts it live: twenty-five deploys so far.",
  "09": "quirq.dev: everything quirq builds, in one little space.",
};
