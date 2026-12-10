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
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["Claude", "clawed"],
  ["OpenClaw", "open claw"],
  ["todos", "to do's"],
  ["todo", "to do"],
  ["Space's", "spaces"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Claude Code, Codex, OpenClaw, Hermes, Antigravity. Each coding agent keeps its own sessions, its own todos, its own bill.",
  "02": "XO Space brings them onto one screen, on your own machine: every project, session, todo and cost.",
  "04": "Underneath sits one local server. Each agent plugs in through its own adapter, so one call works with any of them.",
  "05": "A watcher reads each agent's session files every second, keeping tokens, tool names and touched files. Never the conversation.",
  "06": "Space listens only on this machine, asks for no account, and sends nothing until you sign in.",
  "08": "Then Space maps your workspace: every folder a project, its files beneath it, and ties between files that change together.",
  "09": "Choose a project, and the todos its agents keep orbit around it, each with a status and an agent.",
  "10": "Open one, and its files sit beside its todos, its open sessions and its latest events.",
  "11": "The timeline runs every project's commits in parallel, so you can watch the work grow.",
  "13": "At the end of the day, Space adds up every agent's usage: tokens and cost, per model and per tool.",
  "14": "To begin, run one command in your workspace and open Space. Setup names two folders: your projects, and Space's data.",
  "15": "Five agents, one space. Build, observe and measure agentic work, all on your own machine.",
};
