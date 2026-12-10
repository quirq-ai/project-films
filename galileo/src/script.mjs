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
export const SAY = [["localhost", "local host"]];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [["localhost", "local host"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "A space makes two kinds of things: the apps its agents run, and the files they write.",
  "02": "This is galileo, the inspector of a space: every app and file on this machine, one at a time, under one bar.",
  "04": "Every source gets an address of its own, a name under localhost. Apps are passed through, and files are only read.",
  "05": "Apps that refuse frames still show up, since only galileo may frame them. And every page gets one small script: the bridge.",
  "06": "Click a link inside a source, and the bridge tells the bar where you are.",
  "07": "And galileo starts nothing. If no app answers on a port, its page waits, and tries again every two seconds.",
  "08": "Apps and files, one at a time, under one bar. galileo: the inspector of a space.",
};
