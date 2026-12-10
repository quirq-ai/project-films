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
export const SAY = [["README", "read me"]];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [["Instants", "instance"], ["167", "1 hundred and 67"], ["Claude", "clawed"], ["README", "read me"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Past research sits in folders. Here, each piece comes back as a post you can swipe.",
  "02": "This is Instants: a team's research, as posts and videos, in one library called Curie.",
  "04": "Open a post: every figure names its source, and the timeline comes straight from git.",
  "05": "Ten fixed topics sort the posts, each with its count and date range.",
  "06": "The library searches titles, write-ups, tags and file paths: physics finds five.",
  "07": "And 167 posts have a short video, made by a Claude agent on a local machine.",
  "09": "A collector reads each folder: README first, then docs, data and code, plus its git log.",
  "10": "Claude writes the post. Any figure without a real source is deleted; the rest is saved to Curie.",
  "11": "It picks one of ten topics by written rules: sandboxes and VMs always go to Infrastructure.",
  "12": "Insights only adds up the records: posts, slides, commits, files and size, by month.",
  "13": "From folders to posts you can swipe: Instants, a team library of research posts and videos.",
};
