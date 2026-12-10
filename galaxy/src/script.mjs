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
export const ACCEPT = [["disk", "disc"], ["fourteen thousand", "14000"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Two galaxies swing past each other, and gravity tears their stars into long tails.",
  "02": "This is Galaxy Sandbox: hurl spiral galaxies through space, and watch them merge.",
  "04": "Drag anywhere to aim, let go, and a new galaxy flies the way you threw it.",
  "05": "Presets set up a binary pair, a cluster of six, or one big galaxy, and sliders set speed, gravity and trails.",
  "07": "Each galaxy starts as a disk with two or three spiral arms, every star moving just fast enough to circle its core.",
  "08": "Stars feel only the cores, never each other, so the trio needs fourteen thousand pairs a step, not eleven million.",
  "09": "Softening keeps each pull finite near a core, and every frame takes up to four small steps: velocity first, then position.",
  "10": "When two cores meet close and slow, they merge into one, momentum is kept, and every star stays in play.",
  "11": "Galaxy Sandbox: throw, collide, merge, and let gravity do the rest.",
};
