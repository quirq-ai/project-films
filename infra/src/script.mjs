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
  ["qq", "Q Q"],
  ["xo-space", "X O space"],
  ["infra-config", "infra config"],
  ["test-pipelines", "test pipelines"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["quirq", "quirk"],
  // the transcriber joins the two compounds; the voice says "hand written" and "infra config"
  ["hand-written infra-config", "handwritten infraconfig"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

// Every line is checked against FACTS.md (the change is xo-space PR #304, 7 to 8 Dec 2026).
export const LINES = {
  "01": "Ask the installer what xo-space's canary channel holds: one commit, one digest, generation fifteen.",
  "02": "It began as a pull request. quirq infra is thirteen repos that take changes from there to here, recording every step.",
  "04": "Its check was generated, not hand-written: infra-config renders it from one builder entry, and the gate requires it.",
  "05": "Main moved while it waited. The merge queue tested the exact result, including three tests the pull request never ran.",
  "07": "The main branch built it again. test-pipelines kept the results permanently, the gardener recorded it green, and perf timed its server start.",
  "08": "release named it last known good. The canary built it through recipes, ran every suite, then property tests with a thousand examples.",
  "09": "Deployed and probed, it was promoted: release recorded the operation, then moved the canary pointer.",
  "11": "On this Mac, the installer checked out that commit, verified it, and refused to go back a generation.",
  "12": "Tools move the same way: toolchains publishes Python by digest, and rollers moves the pin through sync, stopping at a pull request.",
  "13": "Setup brings a new machine in: one local form installs qq, which builds, tests and sends changes to the gate.",
  "14": "From pull request to installed release, every step left a record anyone can read. quirq infra.",
};
