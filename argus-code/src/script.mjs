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
export const SAY = [["SQLite", "S-Q-L-ite"]];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["Claude", "clawed"], // said right: Claude sounds like "clawed"
  ["cache", "cash"], // said right: cache sounds like "cash"
  ["localhost", "local host"],
  ["Sub-agents", "subagents"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Every Claude Code and Codex session leaves a transcript on disk: every turn, every tool call, every token.",
  "02": "This is Argus. It reads those transcripts and shows what your agents actually did, and what it cost.",
  "04": "A watcher tails each file as it grows, and an adapter for each agent turns new lines into rows in SQLite.",
  "05": "By default, Claude Code deletes transcripts after thirty days. Argus keeps every row, for good.",
  "06": "Each turn is priced from its own counts: fresh input, output, cache reads and writes, at the model's rates per million.",
  "07": "In a local run, the same turn shows four point two cents. Tokens are exact; costs are estimates.",
  "09": "Open a session to see its shape: tokens per turn, the cost adding up, and the turn where a tool failed.",
  "10": "Sub-agents fold into the session that started them, each with its own cost and the task as it was given.",
  "11": "Every ten minutes, three detectors compare the last week with the four weeks before: tool errors, spending, and cache hits.",
  "12": "And none of it leaves your machine: Argus listens only on localhost, sends no telemetry, and keeps one file.",
  "13": "Every turn, every token, kept on your own machine. Argus: local-first, permanent, and honest about cost.",
};
