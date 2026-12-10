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
  ["XO", "ex-oh"],
  ["xo", "ex-oh"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. Listen to the line once before you add a pair.
export const ACCEPT = [
  // "ex-oh" is how XO is said (the xo film's respelling); the transcriber writes it as one word.
  ["xo", "exo"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

// Every line is checked against FACTS.md (the section named after each frame).
export const LINES = {
  "01": "One command creates a Launchpad app. Add dry run, and it prints the request it would send, and sends nothing.",
  "02": "This is the XO Launchpad CLI: create and deploy apps from your terminal, with the same sign-in as xo.",
  "04": "Without dry run, it prints the app's address and three Docker commands, and app docker shows them again later.",
  "05": "Then app deploy releases your image, and can wait on that exact release: ready, failed, replaced, or timed out.",
  "06": "The same app command does the rest: logs and releases, rollbacks and restarts, environment, ports and domains.",
  "08": "auth login hands the sign-in to xo, reads the key xo saved, checks it, and keeps only an address.",
  "09": "That key goes to one approved address only: never along a redirect, never into Docker, never onto your screen.",
  "10": "Point it at a new address, or at a route outside its thirty-seven user routes, and it stops before anything is sent.",
  "11": "Create an app, deploy it, and check on it, all from your terminal: the XO Launchpad CLI.",
};
