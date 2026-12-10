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
  ["quirq-ai's", "kwirk A I's"],
  ["quirq's", "kwirk's"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["quirq", "quirk"], // "quirq-ai's" said "kwirk A I's"; the transcriber spells the sound as the word
  ["quirq's", "quirk's"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "A hundred and ninety commits in seven days, across sixty-five public repositories, on one page.",
  "02": "This is GitHub activity: a small public dashboard of the work in quirq's public repositories.",
  "04": "First, twelve weeks of commits across every default branch, with the last seven days in the darkest bar.",
  "05": "Beside it, a live feed of the latest sixty events: who did what, in which repository, and when.",
  "06": "Below, a card per repository: language, CI status, open pull requests and issues, latest release, and a twelve-week sparkline.",
  "07": "Open a card, and the repository gets its own page: latest commits and open pull requests.",
  "09": "All of it is gathered on the server, with a read-only token: repositories, weekly commits, events, and their titles.",
  "10": "Twenty-two requests in all. The answer is cached, and after five minutes the next visit refreshes it in the background.",
  "11": "Only public repositories get in. Private ones are filtered out twice, and their pages answer: not found.",
  "12": "With no token at all, the page still loads: zeros everywhere, and one plain line saying what is missing.",
  "13": "Twelve weeks, sixty-five repositories, one page. GitHub activity: a public dashboard for quirq-ai's public repos.",
};
