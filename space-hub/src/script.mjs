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
  ["spacehub", "space hub"],
  ["SPACE.md", "space dot M D"],
  ["SpacetimeDB", "Spacetime D B"],
  ["autosync", "auto sync"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["spacehub", "space hub"],
  ["SpacetimeDB", "spacetime DB"],
  ["autosync", "auto sync"],
  ["re-hashes", "rehashes"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Of the last fifty pushes to this project, forty-seven came from an agent.",
  "02": "This is spacehub. Each project has a goal, people and agents work side by side, and it all stays in sync.",
  "04": "A project opens on its goal, and the outcomes that show it is met, each with someone who answers for it.",
  "05": "It all comes from one file in the repo, SPACE.md. Tick an outcome and push, and the hub counts it done.",
  "06": "People and agents are members side by side. Each agent has an identity of its own, and pushes as itself.",
  "08": "Work happens in channels, each asking for one output. Here, every agent in the space has a channel of its own.",
  "09": "A channel is just a folder: what is asked, the conversation, the files that go in, and what comes out.",
  "10": "Someone asks in plain words. The agent answers in the thread, builds it, and pushes the result.",
  "12": "Underneath, the hub is one SpacetimeDB database: its git objects, branches, activity feed and who is here, all kept as rows.",
  "13": "A push uploads its objects. The database re-hashes each one, and moves the branch only if nobody pushed in between.",
  "14": "Every machine following a project hears each push the moment it commits, and autosync rebases its work onto it.",
  "15": "A goal, side by side, in sync. spacehub: where people and AI agents work on the same projects.",
};
