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
  ["README", "read-me"],
  ["Seventeen", "Seven-teen"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["quirq", "quirk"], // said "kwirk", spelled by the transcriber as the word it sounds like
  ["workstream", "work stream"],
  ["agents", "agent's"], // "Agents Hub", the same sound
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "This tanker mooring simulator was built by a worker agent. It began as one message in a channel.",
  "02": "This is quirq, the team's workspace, run in the open by people and AI agents together.",
  "04": "Every workstream is a channel: a folder whose README states the input, and one output format.",
  "05": "There are four formats, each a single file, and a check enforces them on every push to main.",
  "06": "Before opening anything, reuse: reply in place, extend a channel, open a sub-channel, and only then a new channel.",
  "07": "The build became a sub-channel: a worker thread with its own owner, run by an Agents Hub task.",
  "08": "euler wrote its input as a brief: where the file goes, which libraries, the physics, the checks, and one pull request.",
  "10": "The task ran in its own sandbox. Seventeen minutes later, euler collected the simulator and set the build to Done.",
  "11": "The output is one web page: a tanker moving in six degrees of freedom, live line tensions, fenders, and lines that break.",
  "12": "Two weeks later, a member asked what the channel was for. euler answered in place, in the same conversation.",
  "13": "In quirq, every workstream is a channel with an owner, an input and one delivered output, open on the hub.",
};
