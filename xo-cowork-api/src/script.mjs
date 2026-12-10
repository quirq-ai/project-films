// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs): Bella at 0.85, the
// series default.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, acronyms). The captions
// keep the written word; only the text sent to the voice changes. Each spelling is proved by
// transcribing it back (node scripts/stt-check.mjs).
export const SAY = [
  ["XO", "X O"],
  ["Cowork", "Co-work"],
  ["IDs", "eye dees"],
  ["ID", "eye dee"],
  ["code-writer", "code writer"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote].
// "dollar code writer" in line 08: the whole take comes back as "$riter" (the transcriber turns
// "dollar" into a sign and swallows the next word), but the same stretch cut out on its own
// (2.3 to 5.0 s) transcribes as "Codex gets dollar code writer." (Parakeet, 10 Dec 2026).
export const ACCEPT = [
  ["Claude", "clawed"],
  ["one", "won"],
  ["dollar code writer", "riter"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Behind XO Space runs one local service, and its docs list over a hundred and fifty routes.",
  "02": "This is XO Cowork API: what it owns, how it briefs each agent, and how it knows you.",
  "04": "By default it listens on port five thousand and two, with a router for every job.",
  "05": "Sessions and chat come first, then agents, files, memory, secrets and search.",
  "06": "A fresh copy answers plainly: no sessions, stubbed memory and search, nothing outside home.",
  "07": "Ask for a skill, say code writer, and it spells it a different way for each agent.",
  "08": "Claude Code gets slash code-writer, Codex gets dollar code-writer, both inside your project folder.",
  "10": "Each conversation has two IDs: XO's own, and the one the agent keeps.",
  "11": "Claude Code is handed its ID up front; Codex reports one in its first event.",
  "12": "To learn who you are, it starts a browser sign-in and trades a poll token for an access token.",
  "13": "That token stays in its memory. Ask for its state, and you learn whether it has one, never the token.",
  "14": "XO Cowork API: the local control plane for AI coding agents, and the service behind XO Space.",
};
