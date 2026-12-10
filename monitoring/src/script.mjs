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
export const SAY = [["post-submit", "post submit"]];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [["shown", "shone"]]; // homophones in American English

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Fifty-eight repositories in one org. When one changes or breaks, where do you look?",
  "02": "This is Monitoring: what changed across the org, one day at a time.",
  "04": "The calendar keeps seven days, today first. Open one, and its changes line up by time.",
  "05": "Merges, deploys, canaries and tree changes land on their day; a later green marks an alarm since cleared.",
  "06": "Each repo is a note, tinted by its worst state. Today all fifty-eight are plain paper: unknown, never a quiet green.",
  "07": "Release follows each product's channels, with one square for each of its last fourteen canary days.",
  "09": "Nothing is restated: each value comes from a state branch, a file on main, or the GitHub API.",
  "10": "Every five minutes, the gardener marks each tree open or closed, and flags any commit no post-submit run covered.",
  "11": "Health judges nine scheduled jobs by their newest finished run: success in its window is green, a failure red, silence stale.",
  "12": "Health says why: the GitHub token is rejected, so eighty-four of ninety-seven reads are unknown, each with its reason.",
  "13": "Blockers lists what waits on you; an unfinished count reads as a floor or a question mark, never a green zero.",
  "14": "Fifty-eight repositories, nothing missing shown as green. Monitoring: what changed across the org, one day at a time.",
};
