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
export const ACCEPT = [["bails", "bales"], ["bail", "bale"], ["bail", "bales and a bale"], ["centimetres", "centimeters"], ["120", "1 hundred 20"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "A ball hits the stumps, and every stump and bail flies off as its own rigid body.",
  "02": "This is Boundary Line Cricket: a limited-overs match you can bowl, bat or just watch.",
  "04": "To bowl, steer the target spot, pick one of five deliveries, and press Space.",
  "05": "To bat, press Space as the ball arrives, and the game tells you how early or late you were.",
  "06": "Between balls, the ball tracker shows where it pitched, where it was going, and how far it swung.",
  "07": "Sixes and wickets replay on their own, from a recording of the last twelve seconds.",
  "09": "The ball is a rigid body, stepped 120 times a second through gravity, drag, swing and spin.",
  "10": "Swing bends it through the air until it pitches; then spin grips the pitch, and it turns.",
  "11": "Stumps and bails are rigid bodies too, and a bail that shifts three centimetres breaks the wicket.",
  "12": "Fielders predict the ball's path, and whoever can reach it first runs there across a navmesh.",
  "13": "Those stumps at the start were knocked down by the ball itself. Boundary Line Cricket: bowl, bat, or just watch.",
};
