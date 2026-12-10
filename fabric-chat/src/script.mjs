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
export const SAY = [["0.3.0", "zero point three point oh"]];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
// Homophones the transcriber cannot tell apart by sound (10 Dec 2026): "app's" and "apps",
// "peer" and "pier", "pane" and "pain" are the same sounds, so these takes say the right word.
export const ACCEPT = [["app's", "apps"], ["peer", "pier"], ["pane", "pain"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "This message was endorsed by two companies, ordered into block ten, and committed in about a second.",
  "02": "This is Fabric Chat: Slack-style team chat where every message is a transaction on a Hyperledger Fabric ledger.",
  "04": "Three made-up companies each run their own node: a certificate authority, a peer holding the ledger, an orderer.",
  "05": "A workspace is one ledger. Every company on it keeps a full copy; one left off gets nothing.",
  "06": "Each pane talks only to its own company's peer. Alice's offer reaches Bob through the ledger.",
  "08": "Off the sandbox, a company copies a three-file template, runs one command, and has its own server.",
  "09": "Two companies set up apart share a workspace by swapping public cards. Nothing secret changes hands.",
  "10": "Release 0.3.0 is three public images. A fresh machine ran eighty-six checks on them first.",
  "12": "Press Send: it is signed, endorsed by peers, ordered into a block, and checked by every peer.",
  "13": "The app's panel follows one message: Alice's certificate, both peers, block seven, the verdict.",
  "14": "Each block names the hash of the one before it. Alter an old block, and every later hash changes.",
  "15": "In a private channel, only its companies keep the words. Cedar's peer gets just a hash.",
  "16": "Every message a transaction, every company its own node. Fabric Chat: team chat on a shared ledger.",
};
