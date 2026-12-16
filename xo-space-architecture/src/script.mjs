// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["XO", "X O"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["tea", "t"], // the same sound
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Drop a new folder in with your projects, and start an AI agent in it. Then open this screen. It's all there: the folder, the agent, the files it has changed. Nobody told the screen. So how does it know?",
  "02": "Your computer's operating system can list every program that's running, because it starts them all. But this screen didn't start the agent. You did. You could teach every agent to ring a bell. But who would notice the one that forgot?",
  "04": "So nobody rings anything. In XO Space, the app behind the screen, one small part looks around instead, once a second. It's called the watcher. It goes through your folders, and finds a new one, the tea shop. So it writes that down.",
  "05": "But a folder can't say who's at work in it. The agent can. It keeps a log: a line for every step, so it can pick the work up another day. And the folder's name says where to find it.",
  "06": "So the watcher reads the log. But a log only gets longer, and you wouldn't start again at page one every second. So it leaves a bookmark where it stopped, and goes on from there.",
  "08": "But the agent's log holds your words, its own answers, everything it put in your files. So the watcher's notes are short: when, what was done, and to which file. None of the words.",
  "09": "That's all the screen needs. It never asks the agent anything. It reads the notes: an agent started, a menu was made, the menu was changed. Your computer has a list of what's running. Now your projects have one too, like a small operating system of their own.",
  "10": "But most looks find nothing, and they aren't free. With ten folders, the looking adds up to a second or two in every minute. A bell costs nothing until it rings. So why look?",
  "12": "To see why, switch the whole app off, watcher and all. The agent doesn't notice. For ten minutes it works on, and makes five more changes. A bell would have rung five times, with nobody there to hear it.",
  "13": "Now switch the app back on. The first look does what every look does: it opens the log at the bookmark, and reads on. All five changes are there, each with its own time. A bell you miss is gone. A log is still there.",
  "14": "The watcher does have a blind side. Change a file by hand, and no log says so. Start an agent in some other folder, and it never looks there. In the count made for the article behind this film, that was two out of every three agent runs.",
  "15": "So how does the screen know? Nobody told it. The watcher looks, once a second, and writes down what it sees.",
};
