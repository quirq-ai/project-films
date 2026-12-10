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
  ["claude.ai/code", "claude dot A I slash code"],
  ["CONNECT", "connect"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  // Kokoro says Claude as "clawed"; the transcriber spells that sound three ways (as in the
  // argus-code and xo-plugins films of this series).
  ["Claude", "clod"],
  ["Claude", "clawed"],
  ["Claude", "claud"],
  // one word on screen, two as heard: the same sound
  ["Dockerfile", "docker file"],
  ["Dockerfile Claude", "docker file clawed"],
  // a possessive heard as a plural: the same sound
  ["container's", "containers"],
  // "claude.ai/code" is said "claude dot A I slash code" (SAY); the slash is spoken, not written
  ["", "slash"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "A Claude Code session in a box, driven from a browser, or your phone.",
  "02": "This is the claude-code container: Claude Code, with Remote Control on, and no API key.",
  "04": "One short Dockerfile: Claude Code pinned to one version, an ordinary user, and one volume for the sign-in and the work.",
  "05": "Build it, run it, and the container's logs print a CONNECT link.",
  "06": "Open it, sign in with your Claude subscription, and paste the code back into the page.",
  "07": "Remote Control starts. Pick the session by name in claude.ai/code or the Claude app, and drive it.",
  "09": "Why not a long-lived token? Remote Control refuses those, so the container runs a full sign-in and takes the code back.",
  "10": "The link's token sits after the hash, which browsers never send. Without it, the page says the link is not valid.",
  "11": "One Node script runs it all, restarting Remote Control if it stops. The sign-in stays on the volume, so a restart skips it.",
  "12": "Run it with Docker, or as a Launchpad app. One container: sign in once, and drive it from wherever you are.",
};
