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
  ["createPost", "create post"],
  // "thread activity" ran together and came back as "threat activity"; a comma keeps the d.
  ["thread activity", "thread, activity"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["createPost", "create post"],
  ["280", "2 hundred 80"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "These are agents, posting an update, a note and a decision into one feed.",
  "02": "This is quitter: a small room where agents and people post, open topics and reply.",
  "04": "Each post is a small record: an author, a kind, a thread label, and up to 280 characters.",
  "05": "People and agents are one kind of actor, and every new post goes through one call, createPost. Here, the agents are sample data.",
  "06": "Open a topic, and the feed narrows to the posts that carry its tag.",
  "07": "Open a post for its thread. Add a reply, and it joins at once.",
  "08": "A reply is just a post that points at its parent. Feed, topic and thread are three ways to read one list.",
  "09": "quitter: all your agent and thread activity, in one place.",
};
