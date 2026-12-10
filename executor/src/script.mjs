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
  ["ripgrep", "rip grep"], // plain, it came back "ripgrap"
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["OpenAI", "open ai"], // said "Open A I", as the name is said; the transcriber writes it as two words
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "An AI coding agent works by asking for shell commands. Each one has to run somewhere.",
  "02": "This is Executor: the sandbox an AI coding agent works in. One runs for each chat.",
  "04": "When a chat starts, the Agents Hub opens an OpenAI Agents API session, and Launchpad starts an executor that dials out to it, until the chat ends.",
  "05": "The image brings Node, git, ripgrep, jq, Python and a compiler, and no keys. The agent can only use what is installed.",
  "07": "Inside, a small supervisor runs as root only to hand the workspace over, then starts exec-server as the node user.",
  "08": "Before anything starts, the session values and the folder are checked. A bad one stops it, with exit code one.",
  "09": "If exec-server dies, it is started again after three seconds, then six, twelve, twenty-four, then every thirty.",
  "10": "One chat, one container, one unprivileged user. Executor: the sandbox an AI coding agent works in.",
};
