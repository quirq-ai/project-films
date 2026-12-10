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
  ["quirq", "kwirk"],
  ["qtube", "cue tube"], // the site's name since 10 Dec 2026, said as two words
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["quirq", "quirk"],
  ["byte", "bite"], // a homophone: line 09 says "byte range"
  ["oEmbed", "O embed"], // said "oh embed", the format's own name
  ["re-cut", "recut"], // the hyphen is silent
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Forty-one films about what quirq builds, and one place to watch them. This is qtube.",
  "03": "Type to search titles and summaries, or pick a category: the grid narrows without a reload.",
  "04": "Every film lists its chapters and what comes next. When it ends, the next one starts five seconds later.",
  "05": "Share gives the link, from this moment if you like, the embed code, and the file.",
  "06": "Paste the code into any page: the film plays there, the page can steer it, and it answers.",
  "08": "Options ride on the player's address, the page can send it orders, and captions start off: every film already shows its lines.",
  "09": "Underneath, plain addresses: a page with a preview card, the player, files that seek by byte range, a JSON catalog, and oEmbed.",
  "10": "The catalog is read from the series itself: each project's entry, its brief, its chapters.",
  "11": "And each film is its own image layer, so a re-cut film re-uploads only itself.",
  "12": "Forty-one films, each with a page, a player and a link. qtube.",
};
