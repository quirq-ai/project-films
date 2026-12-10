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
  // Kokoro reads plain "Vercel" with the stress on the first syllable (heard back as "versal").
  ["vercel-activity", "Versell activity"],
  ["Vercel", "Versell"],
  ["IDs", "eye dees"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  // "Vercel" said "Versell" (in SAY): the transcriber writes that sound its own ways.
  ["vercel", "vercell"],
  ["vercel", "vercelle"],
  ["vercel's", "vercell's"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "This page is public. The Vercel account behind it is not. Two short lists stand between them.",
  "02": "This is vercel-activity: a public dashboard of the Vercel projects deployed from our workspace.",
  "04": "Our local run feeds it a made-up account of five projects. Three come from the workspace, so the page shows three.",
  "05": "Each deploy becomes one row: did it work, which commit, how long it built. A private repo gets a hash instead of a message.",
  "06": "Each project gets a card, with its custom domain. Vercel's own addresses carry the team's slug, so they are left out.",
  "07": "A second page shows the account: its name, its domains, and only workspace projects beside them.",
  "09": "The first list is a file of GitHub repos. A Vercel project appears only if it is linked to one of them.",
  "10": "The second is in the code: eight fields per deploy. No preview links, no IDs, no authors or emails, no logs.",
  "11": "A commit message needs one more yes. GitHub, asked with no login, must call the repo public. Any error hides it.",
  "12": "In our local run, every made-up deploy carries an email address. The page shows zero.",
  "13": "A private Vercel account, two short lists, one public page. vercel-activity: our workspace's deploys, and nothing more.",
};
