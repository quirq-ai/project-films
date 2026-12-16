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
  ["quirq-ai", "kwirk A I"],
  ["Quirq", "Kwirk"],
  // 13: "red", what the bot has done; left alone, it was said "reed". After a new take, set the time of
  // "read" in meta.json to where the hearing check hears it (1.84 s): voice.mjs cannot match it to "red",
  // and puts it in the pause before the word.
  ["read again", "red again"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["Quirq", "quirk"],
  ["quirq-ai's", "quirk a i's"],
]; // the respelling, heard as the word it copies

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Fifty-seven repositories, seventeen hundred and sixty articles, every file traced back to its source.",
  "02": "This is Quirq Wiki: a self-evolving knowledge base, written daily by a bot from quirq-ai's public code.",
  "04": "The directory lists all fifty-seven: language, articles, files, and a link to each one's source.",
  "05": "Each source folder gets one article. Here, galileo's: four files, a few lines each.",
  "06": "This text was read from the file itself: its opening comment, its exports, and a link back.",
  "07": "Its history is public: a bot snapshot almost every day since October, as twelve repositories grew to fifty-seven.",
  "09": "Once a day, a scheduled GitHub workflow tests the generator, then runs it across the organization.",
  "10": "It asks GitHub for every quirq-ai repository, keeps the public ones, and clones each, one commit deep.",
  "11": "Each folder becomes one page, every file described by fixed rules, not a language model.",
  "12": "A snapshot commit rebuilds the site: static pages, a search index, and no database.",
  "13": "Fifty-seven repositories, read again each day. Quirq Wiki: built from the source, open for everyone.",
};
