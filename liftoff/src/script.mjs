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
// "Liftoff" is said as "lift off" (04 and 12 come back that way; 02 comes back "LiftOff").
export const ACCEPT = [["Liftoff", "lift off"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

// Every line is checked against FACTS.md (the section named after each id).
export const LINES = {
  "01": "Every Launchpad app comes with three docker commands, and a push password of its own.",
  "02": "Liftoff keeps those passwords encrypted on your computer, and runs login, build and push for you, then checks the registry.",
  "04": "Paste the three commands. Liftoff reads the registry, the push account and the image, and asks for the password once.",
  "05": "Press Deploy, and every step runs in order: checks, login, build, push, and verify.",
  "06": "Every deploy is kept on your computer, with its commit and its image, even the one the registry check caught.",
  "07": "Or deploy from a terminal. A script, or an AI agent, can run it without ever seeing the password.",
  "09": "At rest, each password is sealed with AES. The key sits in a file beside it; on Windows, your account guards it.",
  "10": "When it deploys, the password is piped into docker, inside a throwaway folder that is deleted right after.",
  "11": "Then it asks the registry what the tag points to now. Only the digest it pushed counts as verified.",
  "12": "Three commands, pasted once. Liftoff: one click to deploy, and proof that it landed.",
};
