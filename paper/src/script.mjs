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
  ["IndexedDB", "Indexed D B"],
  ["JSON", "Jason"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [["IndexedDB", "indexed db"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Some ideas start as a few lines on a blank page.",
  "02": "This is Paper: a quiet canvas for sketches, notes and little ideas, saved on your device, with no account.",
  "04": "Press E for the eraser to fix a letter, P to pick up the pen again, and T to type a note.",
  "05": "Each stroke is stored as a list of points. Even the eraser is a stroke, drawn as a cut.",
  "06": "Lift the pen, and the whole notebook is written to IndexedDB, here in your browser. Nothing is ever sent away.",
  "07": "Close the tab, or reload, and the page comes back just as you left it.",
  "08": "To keep a copy, export a backup: one JSON file with every note, every stroke and every point.",
  "09": "A blank page that remembers. Paper: a little room to think, and to draw.",
};
