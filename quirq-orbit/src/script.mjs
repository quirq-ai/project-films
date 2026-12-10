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
  ["XO", "X O"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["quirq", "quirk"],
  ["quirq's", "quirk's"],
  ["site", "sight"], // a homophone: line 06 says "its own site"
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Fifty-one repositories inside one blue globe. This is quirq orbit: quirq's agency site as an orbit of globes, with no build step.",
  "03": "Drag the sky and the ring swings. Rest the pointer on a globe, and it swells.",
  "04": "Process opens five steps, Research seventeen pieces, Notes thirty-eight, each beside its globe.",
  "05": "Work opens on the fourteen apps you can try, and every repository gets a showcase page.",
  "06": "XO opens no panel: its own site fills the screen, and the orbit pauses behind it.",
  "08": "Each globe starts as an icon on a canvas. Where it covers the sphere, a dot stays: 835 on Work.",
  "09": "No build step: the browser runs these files as written, and one tick a frame turns the ring.",
  "10": "A script builds Work from GitHub and reads each repo's phase: fifty-one on its last run, fifty-eight public today.",
  "11": "One blue globe, fifty-one repositories, plain files underneath. quirq orbit, live at this address.",
};
