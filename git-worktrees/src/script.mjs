// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["worktree", "work tree"], // one word on screen, two to the ear
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "You have five small jobs, five AI agents, and one project. Can they all work in it at once?",
  "02": "The project is a small shop, and Git keeps its history. One agent fixes the login, one turns prices into cents, one makes delivery free over fifty dollars. Each has its own file, so what could go wrong?",
  "04": "To find out, five scripts play the agents, all in one folder. Each starts a branch, a line of work of its own. It makes its change, and saves that as a commit. But all five commits are on one branch, and the other four are empty.",
  "05": "That was no accident. In a hundred rounds, four commits out of five landed on another agent's branch. And each time, Git reported success.",
  "06": "The trouble is that a folder is like a desk. It has one set of papers: the files. It has one tray, for the next commit. And it has one sign, for the branch you're on. Whoever turns it last turns it for everyone.",
  "07": "You can tell each agent to check the sign before it saves, and that helps. But the papers are shared too. While the login fix is half written, the shop's tests fail for all five.",
  "09": "You could copy the whole project five times. But then there are five histories, and no copy can see another's work. And the history was never the trouble. Git only adds to it, so all five can share one.",
  "10": "So Git can put another desk beside the same history. It's called a worktree: a new folder, with its own papers, tray and sign. A note inside says where the history is.",
  "11": "The same five jobs again, with a desk for each. A hundred rounds, five hundred commits, and not one is out of place.",
  "13": "The desks still share the branches, and a branch does change. So Git guards it. Ask for one that's open at another desk, and Git says no.",
  "14": "But one thing they share has no guard. Git stash puts unfinished work on a pile, and takes back whatever is on top. There is one pile for all five desks, so the old trouble is back: three times out of four, an agent got somebody else's work.",
  "15": "And no desk can tell you whether the work fits together. One job put prices in cents. One made delivery free over fifty. Each was right, and Git joined them without a conflict. Now one coffee counts as four hundred and fifty, and ships for free. Only the tests noticed.",
  "16": "So can five agents work in one project at once? Yes: one history for all of them, and a desk for each.",
};
