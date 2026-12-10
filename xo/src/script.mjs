// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Pick by ear: render
// one line in several voices (node scripts/kokoro.mjs audition "<line>") and let the requester
// choose. speed is Kokoro's multiplier: lower is calmer.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, acronyms). The captions
// keep the written word; only the text sent to the voice changes. Prove each spelling by
// transcribing it back (node scripts/stt-check.mjs). Respellings are voice specific.
export const SAY = [
  ["xo", "ex-oh"],
  ["XO", "ex-oh"],
  ["ID", "I.D."],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. Listen to the line once before you add a pair.
export const ACCEPT = [
  // "ex-oh" is how XO is said; the transcriber writes it as one word, and runs it into the
  // command after it.
  ["xo", "exo"],
  ["XO's", "exo's"],
  ["XO's", "exos"],
  ["xo share", "exoshare"],
  ["xo login", "exologin"],
  // said as letters, heard as letters
  ["ID", "I D"],
  // homophones
  ["too", "2"],
  ["space's", "spaces"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "With nothing saved, xo status lists its server, XO's cloud API and GitHub.",
  "02": "This is xo, the command line for the XO Cloud API: sign in once, then build and share spaces.",
  "04": "xo login asks its server where to sign in, opens Clerk in your browser, then waits here for the reply.",
  "05": "The server and Clerk swap that one-time code for your account, then you get your key: reused, or new for ninety days.",
  "06": "xo checks the key with XO, then saves it in one file only you can read.",
  "07": "Its public status page lists recent requests by route and status, never a key or a user id.",
  "09": "A space is a name and up to ten GitHub repos, each at a branch, tag or commit; xo install clones them.",
  "10": "Name a kind, like codex, and the space is made on XO's cloud too, with a copy of your key.",
  "11": "xo share sends a user an invite: the space's name and GitHub repos at their refs, nothing else.",
  "12": "They find its ID in xo list shared, accept it as their own, then install the same repos.",
  "13": "Sign in once, share a space, install it anywhere. xo: the command line for the XO Cloud API.",
};
