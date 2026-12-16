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
  ["company uses", "company uzes"], // 02: the verb, with a z; left alone, it was said like the noun ("some uses")
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Three files and Docker give a company its own Fabric Chat server, and none of the three holds a secret.",
  "02": "This is Fabric Chat node: a template a company uses to stand up its own node, and share workspaces with others.",
  "04": "A company fills in one file. Its ID and its node's names go into every certificate, so they can never change.",
  "05": "The chat command writes two more files, then starts each part in turn: a root key, certificates, a ledger, the app.",
  "06": "Every key and password is made on the server and kept in Docker volumes. The folder holds settings, nothing secret.",
  "08": "As it comes, the node is closed to every other server. Point three names to it, and one setting opens three ports.",
  "09": "Administrators swap cards and compare fingerprints. Then the invited node joins only if the first block matches the cards.",
  "10": "So far it has run on stand-in machines, not two real servers, and a company cannot yet leave a workspace.",
  "11": "Three files, Docker, and a node of its own. Fabric Chat node: your company's Fabric Chat server.",
};
