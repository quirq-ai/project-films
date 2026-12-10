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
  ["XO", "X O"],
  ["lkgr", "L K G R"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["disk", "disc"],
  ["colour", "color"],
  // 11 is given "X O" exactly as 02 is (same respelling, the word 0.72 s long in both); 02
  // comes back as "XO", 11 as "Exo": the transcriber's spelling, not a different word.
  ["XO", "exo"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "One commit lands on an empty disk, and a factory rises, each building a group of the repository's files.",
  "02": "This is XO Builders. Paste a public GitHub repository, no sign-in needed, and its history becomes a factory you can replay.",
  "04": "Each file's folder and name suggest what it is: interface, API, core, data, tests, infrastructure, docs or assets.",
  "05": "Each kind becomes a section of the factory. Select one, like Exchange, to see the files it was inferred from.",
  "06": "Changes leave a visible shape. Added work builds up, removed work comes down. It shows how much changed, not how good it is.",
  "07": "Each commit is one construction moment. The worker is its recorded author, and the card shows what it added and removed.",
  "09": "Branches are alternate paths, each with its own factory, colour and timeline. Play them all, and each replays its own chapter.",
  "10": "Same SHA means the exact same snapshot: lkgr matches main, while canary stops one commit short.",
  "11": "Every repository has a building story. XO Builders lets you watch it, one commit at a time.",
};
