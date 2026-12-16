// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs) and by ear for words with two sounds (scripts/sounds.mjs).
export const SAY = [];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  // Kokoro says Claude as "clawed"; the transcriber spells that sound its own way (as in the
  // claude-code and claude-code-mods films).
  ["Claude", "clawed"],
  ["Claude", "claud"],
  ["Claude", "clod"],
  ["web page", "webpage"], // one word or two, the same sound
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

// Cards: 04 Written down, 09 Going back, 13 What can still go wrong.
export const LINES = {
  "01": "You close the window in the middle of a task. What did you lose?",
  "02": "In Claude Code you ask in plain words, and it works on your files. You ask for a web page for Ada's party, in large letters, because she is turning ninety.",
  "03": "It writes the page, and starts a check on the links. Then it begins to tell you how the page looks, and two sentences in, you close the window.",
  "05": "But all that time it was also writing in a file: your words, its answers, and the result of each step. Each piece is saved a fraction of a second after it's finished, long before you quit.",
  "06": "The file appears with your first message, and it gets a long random name. One talk, one file, one name. That is a session.",
  "07": "But two things weren't finished, so the file didn't have them: the result of the check, and the answer you were reading.",
  "08": "So those are what you lose. The check stops, and the two sentences you had already read were only on the screen. Press Escape before you close, and even those are kept.",
  "10": "The next day you start Claude Code again and give it the session's name. It borrows the same file, and sends the whole talk to the model behind it, which remembers nothing by itself. That is called resuming.",
  "11": "Ask it why the letters are so large, and it knows: she is turning ninety. The page doesn't say so. The file does.",
  "12": "And the file is enough. We put it alone in an empty home folder, and the whole talk came back. With everything else but that file, there was no conversation to find.",
  "14": "But if one program can borrow the file, so can two. In one window you write, make it blue. In another, add a map. Both go in the same file, and nothing warns you.",
  "15": "Now go back. It knows about the blue, but it has never heard of the map, the last thing you asked for. Both are in the file. It follows only one.",
  "16": "So to keep both, ask for a copy: a new file, a new name, and the whole talk so far. That is called a fork. But only the talk is copied. Both still work on the same page.",
  "17": "And this file isn't kept forever. After thirty days with nothing new in it, Claude Code deletes it, and doesn't tell you.",
  "18": "So what did you lose? Two sentences, and a check you can run again. Everything that was finished is in the session: a file with a name. The program was only borrowing it.",
};
