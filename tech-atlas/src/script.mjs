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
  ["a hundred and fifty", "150"],
  ["four hundred and two", "402"],
  ["TypeScript", "type script"],
  ["1950", "19 hundred 50"],
  ["2000", "2 thousand"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Fire. Writing. The telegraph. The Web. A hundred and fifty breakthroughs, and four hundred and two links.",
  "02": "This is the Technology Atlas: one curated history of technology, uncertain dates and all.",
  "04": "Filter by era: the Industrial Transformation holds twenty-six. Or by domain: Computing and AI, twenty-four.",
  "05": "Click the telegraph for its date, and how sure that date is. Double-click, and its neighborhood grows to fifty-one.",
  "06": "Links have kinds. A battery enabled it, the telephone built on its wires, it inspired packet switching, and it replaced urgent mail.",
  "07": "Or replay it all on one timeline, a lane per domain, from stone tools to 2023.",
  "09": "Everything lives in one TypeScript file, compiled into the page: thirteen domains, ten eras, six kinds of link.",
  "10": "The layout seeds each domain on a golden-angle spiral, then pushes nodes apart and pulls linked ones together.",
  "11": "The timeline orders by year, then impact. Its scale bends: over three million years take the width of 1950 to 2000.",
  "12": "Fire, writing, the telegraph, the Web: one reading of how they connect. The Technology Atlas.",
};
