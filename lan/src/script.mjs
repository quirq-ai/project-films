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
export const ACCEPT = [
  ["Headscale's", "Headscales"], // the possessive, same sound
  ["Headscale's", "head scales"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Bob types localhost, and gets the dev server Alice is running.",
  "02": "This is lan: private networks for developers. Share a port or a folder, with nothing exposed to the internet.",
  "04": "It starts with one command. Alice gets a network, and an invite for one person, good for a day.",
  "05": "Bob joins with the code. The server keeps only its hash, marks it used, and has Headscale mint a five minute key.",
  "06": "Each network is one group in Headscale's policy. Members reach each other, and no one else.",
  "08": "Then each of them runs lan up. WireGuard starts inside the program itself: no root, and no system VPN.",
  "09": "Bob's local port leads through the tunnel, directly when it can, to Alice's machine and her dev server.",
  "10": "A shared folder can be read, but never written. Paths that try to climb out of it find nothing.",
  "12": "Identity is checked three times: by the server before any change, by Headscale's policy, and by each peer on every connection.",
  "13": "When Alice kicks Bob out, his access ends in about a second, and his old invite cannot bring him back.",
  "14": "Underneath, two Go programs and one JSON file, beside Headscale and its own relay, on one server.",
  "15": "That is lan. Your port, your folder, your team, and no one else.",
};
