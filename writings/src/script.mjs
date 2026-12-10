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
  ["posts.json", "posts dot jason"],
  ["Vercel", "Versell"],
  ["agentic", "ajenntick"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["quirq", "quirk"],
  ["whitepaper", "white paper"],
  ["teardowns", "tear downs"],
  ["Vercel", "vercell"],
  ["hand-made", "handmade"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "This figure is drawn by hand, and says how far to trust it.",
  "02": "This is Writings: research on agentic systems, one self-contained page each.",
  "04": "On the tenth of December, the index lists eighty-three pieces, searchable in full text, newest first.",
  "05": "The whitepaper proposes the quirq: an owner's budget, times the weighted share of checks that pass.",
  "06": "Teardowns take real tools apart: pick a Codex operation to see what changes and what stays.",
  "07": "And every claim says how it is known: derived, illustrative, documented, or still open.",
  "09": "By rule, a post is one HTML file: style and script inline, no web fonts, no libraries, no build.",
  "10": "Figures are hand-made HTML and SVG, in one frame: a label, a status pill, a caption that states the takeaway.",
  "11": "The index is one fetch of posts.json; search loads a word list per piece, only on first use.",
  "12": "Status is plain markup: pills on figures, badges on paragraphs, a footnote on what was not verified.",
  "13": "Any static host will do: Vercel is told to build nothing, and the live copy runs on Caddy.",
  "14": "Drawn by hand, honest about what it knows. This is Writings.",
};
